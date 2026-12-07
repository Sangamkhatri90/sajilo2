                const dbQueryPageSizes = [100, 200, 500];
                let dbQueryRows = [];
                let dbQueryPage = 1;
                let dbQueryPageSize = 200;

                function renderDbQueryPage() {
                    const result = document.getElementById('results');
                    const pagination = document.getElementById('dbQueryResultPagination');
                    const table = result?.querySelector('table');
                    const tbody = table?.tBodies[0];
                    if (!pagination) return;
                    if (!tbody) {
                        pagination.innerHTML = '';
                        return;
                    }

                    const pageCount = Math.ceil(dbQueryRows.length / dbQueryPageSize);
                    dbQueryPage = Math.min(dbQueryPage, Math.max(pageCount, 1));
                    const start = dbQueryRows.length ? ((dbQueryPage - 1) * dbQueryPageSize) + 1 : 0;
                    const end = Math.min(dbQueryPage * dbQueryPageSize, dbQueryRows.length);
                    tbody.replaceChildren(...dbQueryRows.slice(start - 1, end).map((row) => row.cloneNode(true)));

                    pagination.innerHTML = `
                        <button type="button" data-page="previous" aria-label="Previous page" ${dbQueryPage <= 1 ? 'disabled' : ''}>‹</button>
                        <span>Page</span>
                        <select data-page-select aria-label="Page" ${pageCount ? '' : 'disabled'}>
                            ${Array.from({ length: pageCount }, (_, index) => `<option value="${index + 1}" ${index + 1 === dbQueryPage ? 'selected' : ''}>${index + 1}</option>`).join('')}
                        </select>
                        <span>/ ${pageCount}</span>
                        <button type="button" data-page="next" aria-label="Next page" ${dbQueryPage >= pageCount ? 'disabled' : ''}>›</button>
                        <span>${dbQueryRows.length ? `${start}-${end} of ${dbQueryRows.length}` : 'No results'}</span>
                        <label>Rows:
                            <select data-page-size aria-label="Rows per page">
                                ${dbQueryPageSizes.map((size) => `<option value="${size}" ${size === dbQueryPageSize ? 'selected' : ''}>${size}</option>`).join('')}
                            </select>
                        </label>`;
                    pagination.querySelector('[data-page="previous"]').onclick = () => { dbQueryPage -= 1; renderDbQueryPage(); };
                    pagination.querySelector('[data-page="next"]').onclick = () => { dbQueryPage += 1; renderDbQueryPage(); };
                    pagination.querySelector('[data-page-select]').onchange = (event) => { dbQueryPage = Number(event.target.value); renderDbQueryPage(); };
                    pagination.querySelector('[data-page-size]').onchange = (event) => { dbQueryPageSize = Number(event.target.value); dbQueryPage = 1; renderDbQueryPage(); };
                }

                function initializeDbQueryPagination() {
                    const table = document.querySelector('#results table');
                    dbQueryRows = table?.tBodies[0] ? Array.from(table.tBodies[0].rows).map((row) => row.cloneNode(true)) : [];
                    dbQueryPage = 1;
                    renderDbQueryPage();
                }

                document.getElementById('executeBtn').addEventListener('click', () => {
                    const query = document.getElementById('queryTextarea').value;
                    const result = document.getElementById('results');
                    const resultPanel = document.getElementById('dbQueryResultDiv');
                    // Send AJAX request to the server
                    fetch('/execute-query', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({ query }),
                    })
                        .then(response => response.text())
                        .then(data => {
                            result.innerHTML = data;
                            initializeDbQueryPagination();
                            if (resultPanel) resultPanel.style.display = 'flex';
                        })
                        .catch(err => {
                            result.innerHTML = `<p style="color: red;">Error: ${err.message}</p>`;
                            initializeDbQueryPagination();
                            if (resultPanel) resultPanel.style.display = 'flex';
                        });
                });
 
                
            
                document.addEventListener('DOMContentLoaded', () => {
                    const dropdown = document.getElementById('tablesDropdown');
                    const columnDropdown = document.getElementById('columnsDropdown');
                    const textarea = document.getElementById('queryTextarea');
                    const resetButton = document.getElementById('resetButton');
                    const result = document.getElementById('results');
                    const resultPanel = document.getElementById('dbQueryResultDiv');

                    // Function to fetch tables
                    async function loadTables() {
                        try {
                            const response = await fetch('/get-tables');

                            if (!response.ok) {
                                throw new Error(`HTTP error! Status: ${response.status}`);
                            }

                            const tables = await response.json();

                            tables.forEach((table, index) => {
                                const option = document.createElement('option');
                                option.value = table.TABLE_NAME;
                                option.textContent = table.TABLE_NAME;
                                dropdown.appendChild(option);

                                // Automatically select the first table and load its columns
                                if (index === 0) {
                                    dropdown.value = table.TABLE_NAME;
                                    updateQueryAndColumns(table.TABLE_NAME);
                                }
                            });

                            // Add change event listener to load columns for the selected table
                            dropdown.addEventListener('change', () => {
                                const selectedTable = dropdown.value;
                                if (selectedTable) {
                                    updateQueryAndColumns(selectedTable);
                                }
                            });
                        } catch (error) {
                            console.error('Error loading tables:', error);

                        }
                    }

                    // Function to fetch columns of a specific table
                    async function loadColumns(tableName) {
                        try {
                            const response = await fetch(`/get-columns?table=${encodeURIComponent(tableName)}`);

                            if (!response.ok) {
                                throw new Error(`HTTP error! Status: ${response.status}`);
                            }

                            const columns = await response.json();
                            columnDropdown.innerHTML = ''; // Clear existing columns

                            columns.forEach(column => {
                                const option = document.createElement('option');
                                option.value = column.COLUMN_NAME;
                                option.textContent = column.COLUMN_NAME;
                                columnDropdown.appendChild(option);
                            });
                        } catch (error) {
                            console.error('Error loading columns:', error);

                        }
                    }

                    // Function to update the query and load columns for the selected table
                    function updateQueryAndColumns(tableName) {
                        textarea.value = `SELECT * FROM ${tableName};`;
                        loadColumns(tableName);
                    }

                    // Reset the textarea when the reset button is clicked
                    resetButton.addEventListener('click', () => {
                        textarea.value = ''; // Clear the textarea
                        dropdown.selectedIndex = 0; // Reset the table dropdown to the default (disabled) option
                        result.innerHTML = '';
                        dbQueryRows = [];
                        document.getElementById('dbQueryResultPagination').innerHTML = '';
                        if (resultPanel) resultPanel.style.display = 'none';

                    });

                    // Load tables when the DOM is fully loaded
                    loadTables();
                });

                document.addEventListener('DOMContentLoaded', () => {
                    const resultPanel = document.getElementById('dbQueryResultDiv');
                    const dragHandle = resultPanel?.querySelector('.dqa-result-header');
                    const closeResult = () => { if (resultPanel) resultPanel.style.display = 'none'; };
                    document.getElementById('dbQueryResultCloseBtn')?.addEventListener('click', closeResult);
                    document.getElementById('dbQueryResultOkBtn')?.addEventListener('click', closeResult);
                    document.getElementById('dbQueryResultPrintBtn')?.addEventListener('click', () => {
                        const table = document.querySelector('#results table');
                        if (!table) return;
                        const printWindow = window.open('', '_blank');
                        if (!printWindow) return;
                        printWindow.document.write(`<html><head><title>Database Query Result</title><style>table{border-collapse:collapse;width:100%;font-family:Arial,sans-serif}th,td{padding:5px 4px;border:1px solid #b8d0e2}th{background:#e6f2f8;color:#004d80}</style></head><body><h2>Database Query Result</h2>${table.outerHTML}</body></html>`);
                        printWindow.document.close();
                        printWindow.print();
                    });

                    if (!resultPanel || !dragHandle) return;
                    let dragging = false;
                    let offsetX = 0;
                    let offsetY = 0;
                    dragHandle.addEventListener('mousedown', (e) => {
                        if (e.target.closest('button')) return;
                        e.preventDefault();
                        const rect = resultPanel.getBoundingClientRect();
                        resultPanel.style.position = 'fixed';
                        resultPanel.style.transform = 'none';
                        resultPanel.style.left = `${rect.left}px`;
                        resultPanel.style.top = `${rect.top}px`;
                        offsetX = e.clientX - rect.left;
                        offsetY = e.clientY - rect.top;
                        dragging = true;
                    });
                    document.addEventListener('mousemove', (e) => {
                        if (!dragging) return;
                        const rect = resultPanel.getBoundingClientRect();
                        const min = 8;
                        const left = Math.min(Math.max(min, e.clientX - offsetX), Math.max(min, window.innerWidth - rect.width - min));
                        const top = Math.min(Math.max(min, e.clientY - offsetY), Math.max(min, window.innerHeight - rect.height - min));
                        resultPanel.style.left = `${left}px`;
                        resultPanel.style.top = `${top}px`;
                    });
                    document.addEventListener('mouseup', () => { dragging = false; });
                });
