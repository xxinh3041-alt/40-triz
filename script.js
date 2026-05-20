const trizData = [
    // Khối trống tự điền chữ
    { id: "", group: 6, name: "", en: "", isCustom: true },
    // KHỐI TIỆN ÍCH ĐẶC BIỆT: Ép xuống dòng để tạo kết nối dọc
    { id: "↵", group: "break", name: "XUỐNG HÀNG MỚI", en: "NEW LINE", isBreak: true },
    
    // Danh sách 40 thủ thuật tiêu chuẩn
    { id: 1, group: 1, name: "Phân nhỏ", en: "Segmentation" },
    { id: 2, group: 1, name: "Tách biệt", en: "Separation" },
    { id: 3, group: 1, name: "Phẩm chất cục bộ", en: "Local quality" },
    { id: 4, group: 1, name: "Thay đổi tính đối xứng", en: "Symmetry change" },
    { id: 5, group: 1, name: "Kết hợp", en: "Merging" },
    { id: 6, group: 1, name: "Vạn năng", en: "Multi-functionality" },
    { id: 7, group: 1, name: "Búp bê Nga", en: "Nested doll" },
    { id: 8, group: 2, name: "Bù trọng lượng", en: "Weight compensation" },
    { id: 9, group: 2, name: "Chống tác động có hại trước", en: "Preliminary counteraction" },
    { id: 10, group: 2, name: "Hành động trước", en: "Preliminary action" },
    { id: 11, group: 2, name: "Dự phòng bồi thường trước", en: "Beforehand compensation" },
    { id: 12, group: 2, name: "Đồng tiềm năng", en: "Equipotentiality" },
    { id: 13, group: 2, name: "Đảo ngược", en: "The other way around" },
    { id: 14, group: 2, name: "Tăng độ cong", en: "Curvature increase" },
    { id: 15, group: 3, name: "Động hóa", en: "Dynamic parts" },
    { id: 16, group: 3, name: "Thao tác thiếu hoặc thừa", en: "Partial or excessive actions" },
    { id: 17, group: 3, name: "Chuyển sang số chiều mới", en: "Dimensionality change" },
    { id: 18, group: 3, name: "Lắc/Dao động cơ học", en: "Mechanical vibration" },
    { id: 19, group: 3, name: "Tác động định kỳ", en: "Periodic action" },
    { id: 20, group: 3, name: "Liên tục tác động hữu ích", en: "Continuity of useful action" },
    { id: 21, group: 3, name: "Vượt nhanh / Chạy đua", en: "Hurrying / Skipping" },
    { id: 22, group: 4, name: "Biến hại thành lợi", en: "Blessing in disguise" },
    { id: 23, group: 4, name: "Phản hồi", en: "Feedback" },
    { id: 24, group: 4, name: "Trung gian", en: "Intermediary" },
    { id: 25, group: 4, name: "Tự phục vụ", en: "Self-service" },
    { id: 26, group: 4, name: "Sao chép", en: "Copying" },
    { id: 27, group: 4, name: "Vật rẻ tiền thay cho vật đắt tiền", en: "Cheap short-living" },
    { id: 28, group: 4, name: "Thay thế tương tác cơ học", en: "Mechanical interaction" },
    { id: 29, group: 4, name: "Sử dụng hệ thủy lực và khí nén", en: "Pneumatics/hydraulics" },
    { id: 30, group: 5, name: "Sử dụng vỏ mỏng/màng linh hoạt", en: "Flexible shells" },
    { id: 31, group: 5, name: "Sử dụng vật liệu xốp", en: "Porous materials" },
    { id: 32, group: 5, name: "Thay đổi tính chất quang học", en: "Optical properties" },
    { id: 33, group: 5, name: "Đồng nhất", en: "Homogeneity" },
    { id: 34, group: 5, name: "Loại bỏ và tái sinh", en: "Discarding/recovering" },
    { id: 35, group: 5, name: "Thay đổi các tham số", en: "Parameter changes" },
    { id: 36, group: 5, name: "Sử dụng đối pha", en: "Phase transitions" },
    { id: 37, group: 5, name: "Sử dụng sự nở nhiệt", en: "Thermal expansion" },
    { id: 38, group: 5, name: "Sử dụng chất oxy hóa mạnh", en: "Strong oxidants" },
    { id: 39, group: 5, name: "Thay đổi môi trường trơ", en: "Inert atmosphere" },
    { id: 40, group: 5, name: "Sử dụng vật liệu composite", en: "Composite materials" }
];

document.addEventListener("DOMContentLoaded", () => {
    const palette = document.getElementById("block-palette");
    const dropZone = document.getElementById("drop-zone");

    function createBlockHTML(item) {
        const centerContent = item.isCustom 
            ? `<input type="text" class="scratch-input input-name" placeholder="Nhập tên thủ thuật..." value="${item.name}">`
            : `<span class="block-text">${item.name}</span>`;

        return `
            <div class="block-content">
                <div class="block-cell" style="width: 1%; text-wrap: nowrap;">
                    <span class="block-label">${item.isBreak ? 'Lệnh' : 'Thủ thuật'}</span>
                </div>
                <div class="block-cell" style="width: 1%;">
                    <input type="text" class="scratch-input input-id" value="${item.id}">
                </div>
                <div class="block-cell">
                    ${centerContent}
                </div>
                <div class="block-cell" style="width: 1%; text-align: right; text-wrap: nowrap;">
                    <input type="text" class="scratch-input input-en" value="${item.en}">
                </div>
            </div>
            <div class="block-delete-btn" title="Xóa khối này">×</div>
        `;
    }

    function setupBlockEvents(block) {
        const inputs = block.querySelectorAll('.scratch-input');
        inputs.forEach(input => {
            input.addEventListener('mousedown', (e) => e.stopPropagation());
            input.addEventListener('dragstart', (e) => e.preventDefault());
        });

        const deleteBtn = block.querySelector('.block-delete-btn');
        if (deleteBtn) {
            deleteBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                
                // Nếu xóa khối ngắt dòng, cần xóa cả thẻ div break đi kèm của nó
                if(block.classList.contains('has-break') && block.nextSibling) {
                    if(block.nextSibling.classList && block.nextSibling.classList.contains('block-row-break')) {
                        block.nextSibling.remove();
                    }
                }
                
                block.remove();
                if (dropZone.querySelectorAll(".scratch-block").length === 0) {
                    const placeholder = document.querySelector(".placeholder-text");
                    if (placeholder) placeholder.style.display = "block";
                }
            });
        }
    }

    // 1. Tạo danh sách khối lệnh lề trái
    trizData.forEach((item, index) => {
        const block = document.createElement("div");
        block.className = `scratch-block group-${item.group}`;
        block.draggable = true;
        block.innerHTML = createBlockHTML(item);
        
        setupBlockEvents(block);

        block.addEventListener("dragstart", (e) => {
            block.classList.add("dragging");
            e.dataTransfer.setData("text/plain", index);
        });

        block.addEventListener("dragend", () => {
            block.classList.remove("dragging");
        });

        palette.appendChild(block);
    });

    // 2. Kéo đè qua vùng làm việc
    dropZone.addEventListener("dragover", (e) => {
        e.preventDefault();
        
        const placeholder = document.querySelector(".placeholder-text");
        if (placeholder) placeholder.style.display = "none";

        const afterElement = getDragAfterElement(dropZone, e.clientX, e.clientY);
        const draggingBlock = document.querySelector(".dragging");

        if (draggingBlock && draggingBlock.parentElement === dropZone) {
            // Nếu là khối ngắt dòng đang di chuyển, di chuyển cả thẻ break đi kèm theo sau nó
            const targetBreak = draggingBlock.classList.contains('has-break') ? draggingBlock.nextSibling : null;
            
            if (afterElement == null) {
                dropZone.appendChild(draggingBlock);
                if(targetBreak) dropZone.appendChild(targetBreak);
            } else {
                dropZone.insertBefore(draggingBlock, afterElement);
                if(targetBreak) dropZone.insertBefore(targetBreak, draggingBlock.nextSibling);
            }
        }
    });

    // 3. Thả khối vào vùng làm việc
    dropZone.addEventListener("drop", (e) => {
        e.preventDefault();
        const index = e.dataTransfer.getData("text/plain");
        const draggingBlock = document.querySelector(".dragging");

        if (draggingBlock && draggingBlock.parentElement !== dropZone) {
            const blockData = trizData[index];
            if (blockData) {
                const newBlock = document.createElement("div");
                newBlock.className = `scratch-block group-${blockData.group}`;
                newBlock.draggable = true;
                
                const sourceBlock = palette.children[index];
                const currentIdValue = sourceBlock ? sourceBlock.querySelector('.input-id').value : blockData.id;
                const currentEnValue = sourceBlock ? sourceBlock.querySelector('.input-en').value : blockData.en;
                
                const clonedData = { ...blockData, id: currentIdValue, en: currentEnValue };
                if (blockData.isCustom && sourceBlock) {
                    clonedData.name = sourceBlock.querySelector('.input-name').value;
                }

                newBlock.innerHTML = createBlockHTML(clonedData);
                setupBlockEvents(newBlock);

                newBlock.addEventListener("dragstart", () => newBlock.classList.add("dragging"));
                newBlock.addEventListener("dragend", () => newBlock.classList.remove("dragging"));

                // Tạo thẻ bẻ hàng vật lý nếu thả khối "XUỐNG HÀNG MỚI"
                let breakDiv = null;
                if (blockData.isBreak) {
                    newBlock.classList.add('has-break');
                    breakDiv = document.createElement('div');
                    breakDiv.className = 'block-row-break';
                }

                const afterElement = getDragAfterElement(dropZone, e.clientX, e.clientY);
                if (afterElement == null) {
                    dropZone.appendChild(newBlock);
                    if(breakDiv) dropZone.appendChild(breakDiv);
                } else {
                    dropZone.insertBefore(newBlock, afterElement);
                    if(breakDiv) dropZone.insertBefore(breakDiv, newBlock.nextSibling);
                }
            }
        }
    });

    // THUẬT TOÁN ĐA HƯỚNG: Tính khoảng cách theo cả trục X và trục Y bằng công thức Pitago d = sqrt(dx^2 + dy^2)
    function getDragAfterElement(container, x, y) {
        const draggableElements = [...container.querySelectorAll(".scratch-block:not(.dragging):not(.block-row-break)")];

        return draggableElements.reduce((closest, child) => {
            const box = child.getBoundingClientRect();
            
            // Tìm tâm của khối hiện tại để so sánh với mũi tên chuột
            const centerX = box.left + box.width / 2;
            const centerY = box.top + box.height / 2;
            
            // Tính khoảng cách hình học thực tế từ chuột đến tâm khối
            const distance = Math.sqrt(Math.pow(x - centerX, 2) + Math.pow(y - centerY, 2));

            // Điều kiện chèn: Nếu chuột nằm trước cạnh lề phải của khối (khi xếp ngang) hoặc nằm trên (khi xếp dọc)
            if (x < box.right && y < box.bottom + 10) {
                if (distance < closest.distance) {
                    return { distance: distance, element: child };
                }
            }
            return closest;
        }, { distance: Number.POSITIVE_INFINITY }).element;
    }
});