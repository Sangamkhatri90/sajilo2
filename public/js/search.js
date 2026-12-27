function setupSearchPanel({ searchBtn, panel, container, closeBtn, cancelBtn, openClass }) {
    const get = (id) => document.getElementById(id);
    const searchButton = get(searchBtn);
    const searchPanel = get(panel);
    const movableDiv = get(container);

    if (!searchButton || !searchPanel || !movableDiv) {
        console.warn("setupSearchPanel: missing element", { searchBtn, panel, container });
        return;
    }

    searchPanel.style.transition = "all 0.3s ease";

    searchButton.addEventListener("click", (e) => {
        e.preventDefault();
        const isHidden = ["", "none"].includes(searchPanel.style.display);
        searchPanel.style.display = isHidden ? "block" : "none";
        movableDiv.classList.toggle(openClass, isHidden);
    });

    function close(e) {
        e.preventDefault();
        movableDiv.style.display = "none";
        searchPanel.style.display = "none";
        movableDiv.classList.remove(openClass);
    }

    get(closeBtn)?.addEventListener("click", close);
    get(cancelBtn)?.addEventListener("click", close);
}

// For forms that follow your jv/tm pattern
const standard = (prefix, n) => ({
    searchBtn: `${prefix}-search-button`,
    panel: `${prefix}-search`,
    container: `movableDiv${n}`,
    closeBtn: `closeButton${n}`,
    cancelBtn: `cancelButton${n}`,
    openClass: `${prefix}-search-open`,
});

document.addEventListener("DOMContentLoaded", () => {
    [
        standard("jv", 38),
        standard("tm", 99),
        standard("rv", 98),
        standard("pvm",106)
        // for other divs and forms having different ids 
        // {
        //     searchBtn: "financialreportsearchbtn",
        //     panel: "financailreportsearchform",
        //     container: "FinancailReportResult",
        //     closeBtn: "financailreportclosebtn",
        //     cancelBtn: "financailreportcancelbtn",
        //     openClass: "financial-report-search-open",
        // },
    ].forEach(setupSearchPanel);
});


document.addEventListener("DOMContentLoaded", function () {
const searchButton = document.getElementById("lm-search-button");
const movableDiv = document.getElementById("movableDiv88");
const searchPanel = document.getElementById("lm-search");

searchButton.addEventListener("click", function (e) {
    e.preventDefault(); // Prevent default button behavior

    // Toggle the search panel visibility
    if (searchPanel.style.display === "none" || searchPanel.style.display === "") {
        searchPanel.style.display = "block";
        movableDiv.style.width = "92%"; // Expand the movableDiv
    } else {
        searchPanel.style.display = "none";
        movableDiv.style.width = "920px"; // Restore the original width
    }

    // Smooth transitions for both the div and panel
    movableDiv.style.transition = "width 0.3s ease";
    searchPanel.style.transition = "all 0.3s ease";
});
});

//Sub Ledger Master
document.addEventListener("DOMContentLoaded", function () {
    const searchButton = document.getElementById("slm-search-button");
    const movableDiv = document.getElementById("movableDiv91");
    const searchPanel = document.getElementById("slm-search");
    
    searchButton.addEventListener("click", function (e) {
        e.preventDefault(); // Prevent default button behavior
    
        // Toggle the search panel visibility
        if (searchPanel.style.display === "none" || searchPanel.style.display === "") {
            searchPanel.style.display = "block";
            movableDiv.style.width = "97%"; // Expand the movableDiv
        } else {
            searchPanel.style.display = "none";
            movableDiv.style.width = "1000px"; // Restore the original width
        }
    
        // Smooth transitions for both the div and panel
        movableDiv.style.transition = "width 0.3s ease";
        searchPanel.style.transition = "all 0.3s ease";
    });
    });

    
    
//Collector Master
document.addEventListener("DOMContentLoaded", function () {
    const searchButton = document.getElementById("cm-search-button");
    const movableDiv = document.getElementById("movableDiv94");
    const searchPanel = document.getElementById("cm-search");
    
    searchButton.addEventListener("click", function (e) {
        e.preventDefault(); // Prevent default button behavior

        // Toggle the search panel visibility
        if (searchPanel.style.display === "none" || searchPanel.style.display === "") {
            searchPanel.style.display = "block";
            movableDiv.style.width = "86%"; // Expand the movableDiv
        } else {
            searchPanel.style.display = "none";
            movableDiv.style.width = "870px"; // Restore the original width
        }

        // Smooth transitions for both the div and panel
        movableDiv.style.transition = "width 0.3s ease";
        searchPanel.style.transition = "all 0.3s ease";
    });
    });
    
//Doc Class Master
document.addEventListener("DOMContentLoaded", function () {
    const searchButton = document.getElementById("dcm-search-button");
    const movableDiv = document.getElementById("movableDiv30");
    const searchPanel = document.getElementById("dcm-search");
    
    searchButton.addEventListener("click", function (e) {
        e.preventDefault(); // Prevent default button behavior

        // Toggle the search panel visibility
        if (searchPanel.style.display === "none" || searchPanel.style.display === "") {
            searchPanel.style.display = "block";
            movableDiv.style.width = "86%"; // Expand the movableDiv
        } else {
            searchPanel.style.display = "none";
            movableDiv.style.width = "860px"; // Restore the original width
        }

        // Smooth transitions for both the div and panel
        movableDiv.style.transition = "width 0.3s ease";
        searchPanel.style.transition = "all 0.3s ease";
    });
    });



//Member Master
document.addEventListener("DOMContentLoaded", function () {
    const searchButton = document.getElementById("mm-search-button");
    const movableDiv = document.getElementById("movableDiv96");
    const searchPanel = document.getElementById("mm-search");
    
    searchButton.addEventListener("click", function (e) {
        e.preventDefault(); // Prevent default button behavior

        // Toggle the search panel visibility
        if (searchPanel.style.display === "none" || searchPanel.style.display === "") {
            searchPanel.style.display = "block";
            movableDiv.style.width = "1425px"; // Adjust width for the movableDiv to accommodate the bigger panel
        } else {
            searchPanel.style.display = "none";
            movableDiv.style.width = "947px"; // Restore the original width
        }

        // Smooth transitions for both the div and panel
        movableDiv.style.transition = "width 0.3s ease";
        searchPanel.style.transition = "all 0.3s ease";
    });
    });

    //Account Type Master
document.addEventListener("DOMContentLoaded", function () {
    const searchButton = document.getElementById("atm-search-button");
    const movableDiv = document.getElementById("movableDiv76");
    const searchPanel = document.getElementById("atm-search");
    
    searchButton.addEventListener("click", function (e) {
        e.preventDefault(); // Prevent default button behavior
    
        // Toggle the search panel visibility
        if (searchPanel.style.display === "none" || searchPanel.style.display === "") {
            searchPanel.style.display = "block";
            movableDiv.style.width = "84%"; // Expand the movableDiv
        } else {
            searchPanel.style.display = "none";
            movableDiv.style.width = "820px"; // Restore the original width
        }
    
        // Smooth transitions for both the div and panel
        movableDiv.style.transition = "width 0.3s ease";
        searchPanel.style.transition = "all 0.3s ease";
    });
    });

       //Interest Setting
document.addEventListener("DOMContentLoaded", function () {
    const searchButton = document.getElementById("is-search-button");
    const movableDiv = document.getElementById("movableDiv37");
    const searchPanel = document.getElementById("is-search");
    
    searchButton.addEventListener("click", function (e) {
        e.preventDefault(); // Prevent default button behavior
    
        // Toggle the search panel visibility
        if (searchPanel.style.display === "none" || searchPanel.style.display === "") {
            searchPanel.style.display = "block";
            movableDiv.style.width = "92%"; // Expand the movableDiv
        } else {
            searchPanel.style.display = "none";
            movableDiv.style.width = "820px"; // Restore the original width
        }
    
        // Smooth transitions for both the div and panel
        movableDiv.style.transition = "width 0.3s ease";
        searchPanel.style.transition = "all 0.3s ease";
    });
    });

    
       //Penalty Setting
document.addEventListener("DOMContentLoaded", function () {
    const searchButton = document.getElementById("ps-search-button");
    const movableDiv = document.getElementById("movableDiv45");
    const searchPanel = document.getElementById("ps-search");
    
    searchButton.addEventListener("click", function (e) {
        e.preventDefault(); // Prevent default button behavior
    
        // Toggle the search panel visibility
        if (searchPanel.style.display === "none" || searchPanel.style.display === "") {
            searchPanel.style.display = "block";
            movableDiv.style.width = "92%"; // Expand the movableDiv
        } else {
            searchPanel.style.display = "none";
            movableDiv.style.width = "820px"; // Restore the original width
        }
    
        // Smooth transitions for both the div and panel
        movableDiv.style.transition = "width 0.3s ease";
        searchPanel.style.transition = "all 0.3s ease";
    });
    });

        //Rebate Setting
document.addEventListener("DOMContentLoaded", function () {
    const searchButton = document.getElementById("rs-search-button");
    const movableDiv = document.getElementById("movableDiv49");
    const searchPanel = document.getElementById("rs-search");
    
    searchButton.addEventListener("click", function (e) {
        e.preventDefault(); // Prevent default button behavior
    
        // Toggle the search panel visibility
        if (searchPanel.style.display === "none" || searchPanel.style.display === "") {
            searchPanel.style.display = "block";
            movableDiv.style.width = "92%"; // Expand the movableDiv
        } else {
            searchPanel.style.display = "none";
            movableDiv.style.width = "820px"; // Restore the original width
        }
    
        // Smooth transitions for both the div and panel
        movableDiv.style.transition = "width 0.3s ease";
        searchPanel.style.transition = "all 0.3s ease";
    });
    });

    
        //Alert Setting
document.addEventListener("DOMContentLoaded", function () {
    const searchButton = document.getElementById("as-search-button");
    const movableDiv = document.getElementById("movableDiv102");
    const searchPanel = document.getElementById("as-search");
    
    searchButton.addEventListener("click", function (e) {
        e.preventDefault(); // Prevent default button behavior
    
        // Toggle the search panel visibility
        if (searchPanel.style.display === "none" || searchPanel.style.display === "") {
            searchPanel.style.display = "block";
            movableDiv.style.width = "92%"; // Expand the movableDiv
        } else {
            searchPanel.style.display = "none";
            movableDiv.style.width = "820px"; // Restore the original width
        }
    
        // Smooth transitions for both the div and panel
        movableDiv.style.transition = "width 0.3s ease";
        searchPanel.style.transition = "all 0.3s ease";
    });
    });

//Cheque Master Issue
document.addEventListener("DOMContentLoaded", function () {
    const searchButton = document.getElementById("cim-search-button");
    const movableDiv = document.getElementById("movableDiv104");
    const searchPanel = document.getElementById("cim-search");
    
    searchButton.addEventListener("click", function (e) {
        e.preventDefault(); // Prevent default button behavior
    
        // Toggle the search panel visibility
        if (searchPanel.style.display === "none" || searchPanel.style.display === "") {
            searchPanel.style.display = "block";
            movableDiv.style.width = "85%"; // Expand the movableDiv
        } else {
            searchPanel.style.display = "none";
            movableDiv.style.width = "857px"; // Restore the original width
        }
    
        // Smooth transitions for both the div and panel
        movableDiv.style.transition = "width 0.3s ease";
        searchPanel.style.transition = "all 0.3s ease";
    });
    });



    //Collection Master
    document.addEventListener("DOMContentLoaded", function () {
        const searchButton = document.getElementById("colm-search-button");
        const movableDiv = document.getElementById("movableDiv108");
        const searchPanel = document.getElementById("colm-search");
    
        searchButton.addEventListener("click", function (e) {
            e.preventDefault(); // Prevent default button behavior
    
            // Toggle the search panel visibility
            if (searchPanel.style.display === "none" || searchPanel.style.display === "") {
                searchPanel.style.display = "block";
                movableDiv.style.width = "1482px"; // Expand the movableDiv
            } else {
                searchPanel.style.display = "none";
                movableDiv.style.width = "1013px"; // Restore the original width
            }
    
            // Smooth transitions for both the div and panel
            movableDiv.style.transition = "width 0.3s ease";
            searchPanel.style.transition = "all 0.3s ease";
        });
    });

        

//Distribution Master
document.addEventListener("DOMContentLoaded", function () {
    const searchButton = document.getElementById("dim-search-button");
    const movableDiv = document.getElementById("movableDiv110");
    const searchPanel = document.getElementById("dim-search");

    searchButton.addEventListener("click", function (e) {
        e.preventDefault(); // Prevent default button behavior

        // Toggle the search panel visibility
        if (searchPanel.style.display === "none" || searchPanel.style.display === "") {
            searchPanel.style.display = "block";
            movableDiv.style.width = "1482px"; // Expand the movableDiv
        } else {
            searchPanel.style.display = "none";
            movableDiv.style.width = "1013px"; // Restore the original width
        }

        // Smooth transitions for both the div and panel
        movableDiv.style.transition = "width 0.3s ease";
        searchPanel.style.transition = "all 0.3s ease";
    });
});

//Interest Posting Master
document.addEventListener("DOMContentLoaded", function () {
    const searchButton = document.getElementById("ipm-search-button");
    const movableDiv = document.getElementById("movableDiv112");
    const searchPanel = document.getElementById("ipm-search");

    searchButton.addEventListener("click", function (e) {
        e.preventDefault(); // Prevent default button behavior

        // Toggle the search panel visibility
        if (searchPanel.style.display === "none" || searchPanel.style.display === "") {
            searchPanel.style.display = "block";
            movableDiv.style.width = "1482px"; // Expand the movableDiv
        } else {
            searchPanel.style.display = "none";
            movableDiv.style.width = "1013px"; // Restore the original width
        }

        // Smooth transitions for both the div and panel
        movableDiv.style.transition = "width 0.3s ease";
        searchPanel.style.transition = "all 0.3s ease";
    });
});

//Mbank Voucher Master
document.addEventListener("DOMContentLoaded", function () {
    const searchButton = document.getElementById("mvm-search-button");
    const movableDiv = document.getElementById("movableDiv114");
    const searchPanel = document.getElementById("mvm-search");

    searchButton.addEventListener("click", function (e) {
        e.preventDefault(); // Prevent default button behavior

        // Toggle the search panel visibility
        if (searchPanel.style.display === "none" || searchPanel.style.display === "") {
            searchPanel.style.display = "block";
            movableDiv.style.width = "1482px"; // Expand the movableDiv
        } else {
            searchPanel.style.display = "none";
            movableDiv.style.width = "1013px"; // Restore the original width
        }

        // Smooth transitions for both the div and panel
        movableDiv.style.transition = "width 0.3s ease";
        searchPanel.style.transition = "all 0.3s ease";
    });
});

//Share Transaction Master
document.addEventListener("DOMContentLoaded", function () {
    const searchButton = document.getElementById("stm-search-button");
    const movableDiv = document.getElementById("movableDiv116");
    const searchPanel = document.getElementById("stm-search");

    searchButton.addEventListener("click", function (e) {
        e.preventDefault(); // Prevent default button behavior

        // Toggle the search panel visibility
        if (searchPanel.style.display === "none" || searchPanel.style.display === "") {
            searchPanel.style.display = "block";
            movableDiv.style.width = "1482px"; // Expand the movableDiv
        } else {
            searchPanel.style.display = "none";
            movableDiv.style.width = "1013px"; // Restore the original width
        }

        // Smooth transitions for both the div and panel
        movableDiv.style.transition = "width 0.3s ease";
        searchPanel.style.transition = "all 0.3s ease";
    });
});


//Collection Cheque Master
document.addEventListener("DOMContentLoaded", function () {
    const searchButton = document.getElementById("ccm-search-button");
    const movableDiv = document.getElementById("movableDiv119");
    const searchPanel = document.getElementById("ccm-search");

    searchButton.addEventListener("click", function (e) {
        e.preventDefault(); // Prevent default button behavior

        // Toggle the search panel visibility
        if (searchPanel.style.display === "none" || searchPanel.style.display === "") {
            searchPanel.style.display = "block";
            movableDiv.style.width = "1482px"; // Expand the movableDiv
        } else {
            searchPanel.style.display = "none";
            movableDiv.style.width = "1013px"; // Restore the original width
        }

        // Smooth transitions for both the div and panel
        movableDiv.style.transition = "width 0.3s ease";
        searchPanel.style.transition = "all 0.3s ease";
    });
});
