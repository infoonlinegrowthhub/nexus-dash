/**
 * Nexus Dash - Media Uploader, Compressor & Thermal Barcode Generator
 * Purpose: Zero-dependency browser image uploader (drag-and-drop + file picker + canvas compression)
 *          and deterministic offline SVG barcode rendering for 4x6 AWB shipping labels.
 */

const NexusMedia = {
    /**
     * Compresses raster images via HTML5 Canvas so localStorage/NexusStore handles multiple photos safely.
     */
    optimizeImageFile(file, options = {}) {
        const maxWidth = options.maxWidth || 960;
        const quality = options.quality || 0.82;

        return new Promise((resolve, reject) => {
            if (!file) {
                reject(new Error("No file selected"));
                return;
            }

            const reader = new FileReader();
            reader.onerror = () => reject(new Error("Failed to read file"));
            reader.onload = (ev) => {
                const rawResult = ev.target.result;
                // Keep small SVGs verbatim
                if (file.type === "image/svg+xml") {
                    resolve(rawResult);
                    return;
                }

                const img = new Image();
                img.onerror = () => resolve(rawResult);
                img.onload = () => {
                    try {
                        let w = img.naturalWidth || img.width;
                        let h = img.naturalHeight || img.height;
                        if (w > maxWidth && maxWidth > 0) {
                            h = Math.round((h * maxWidth) / w);
                            w = maxWidth;
                        }
                        const canvas = document.createElement("canvas");
                        canvas.width = Math.max(1, w);
                        canvas.height = Math.max(1, h);
                        const ctx = canvas.getContext("2d");
                        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

                        const mime = file.type === "image/png" ? "image/png" : "image/jpeg";
                        const compressed = canvas.toDataURL(mime, quality);
                        resolve(compressed.length < rawResult.length ? compressed : rawResult);
                    } catch (e) {
                        resolve(rawResult);
                    }
                };
                img.src = rawResult;
            };
            reader.readAsDataURL(file);
        });
    },

    /**
     * Binds drag-and-drop + click-to-browse onto a .media-dropzone element.
     */
    bindDropzone({ zoneId, inputId, maxWidth = 960, onFilesProcessed }) {
        const zone = document.getElementById(zoneId);
        const input = document.getElementById(inputId);
        if (!zone || !input || typeof onFilesProcessed !== "function") return;

        async function handleFileList(fileList) {
            const files = Array.from(fileList || []).filter(f => f.type.startsWith("image/"));
            if (!files.length) {
                if (typeof showToast === "function") showToast("Please select valid image files (PNG, JPG, WebP, SVG)", "warning");
                return;
            }
            const results = [];
            for (const f of files) {
                try {
                    const dataUrl = await NexusMedia.optimizeImageFile(f, { maxWidth });
                    const baseAlt = f.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ").trim();
                    results.push({ url: dataUrl, name: f.name, alt: baseAlt || "Uploaded image" });
                } catch (err) {
                    if (typeof showToast === "function") showToast(`Could not process ${f.name}`, "danger");
                }
            }
            if (results.length) {
                onFilesProcessed(results);
            }
        }

        zone.addEventListener("click", (e) => {
            if (e.target.closest("button, a, input")) return;
            input.click();
        });

        zone.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                input.click();
            }
        });

        input.addEventListener("change", () => {
            if (input.files && input.files.length) {
                handleFileList(input.files);
                input.value = "";
            }
        });

        ["dragenter", "dragover"].forEach(evt => {
            zone.addEventListener(evt, (e) => {
                e.preventDefault();
                e.stopPropagation();
                zone.classList.add("drag-over");
            });
        });

        ["dragleave", "drop"].forEach(evt => {
            zone.addEventListener(evt, (e) => {
                e.preventDefault();
                e.stopPropagation();
                zone.classList.remove("drag-over");
            });
        });

        zone.addEventListener("drop", (e) => {
            if (e.dataTransfer && e.dataTransfer.files) {
                handleFileList(e.dataTransfer.files);
            }
        });
    },

    /**
     * Generates a crisp vector Code-128 style barcode SVG deterministically from an AWB/Invoice number.
     */
    renderBarcodeSvg(codeText, width = 260, height = 52) {
        const clean = String(codeText || "NXS-AWB-0001").toUpperCase();
        const bars = [];
        // Start guard bars
        bars.push(2, 1, 2, 1, 1, 2);
        for (let i = 0; i < clean.length; i++) {
            const ch = clean.charCodeAt(i);
            bars.push(
                ((ch >> 0) & 3) + 1,
                ((ch >> 2) & 1) + 1,
                ((ch >> 3) & 3) + 1,
                ((ch >> 5) & 1) + 1,
                ((i % 2) + 1),
                ((ch % 2) + 1)
            );
        }
        // Stop guard bars
        bars.push(2, 1, 1, 2, 2);

        const totalUnits = bars.reduce((a, b) => a + b, 0);
        let cursor = 0;
        let rects = "";
        bars.forEach((u, idx) => {
            if (idx % 2 === 0) {
                rects += `<rect x="${cursor}" y="0" width="${u}" height="${height}" fill="#0f172a"/>`;
            }
            cursor += u;
        });

        return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${totalUnits} ${height}" width="${width}" height="${height}" preserveAspectRatio="none" role="img" aria-label="Barcode ${clean}" style="display:block; margin:0 auto; max-width:100%;">${rects}</svg>`;
    }
};
