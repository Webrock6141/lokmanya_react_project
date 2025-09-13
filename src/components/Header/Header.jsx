import { ChevronDown, ChevronRight } from "lucide-react";
import { useState } from "react";
import { useNavigate } from 'react-router-dom';

const MegaMenu = () => {
  const [visibleMenu, setVisibleMenu] = useState(null);
  const [activeCategory, setActiveCategory] = useState(null);

  const menuTabs = ["Menus", "Deposit", "Loan"];
  const navigate = useNavigate();

  const categoryMap = {
    Menus: [
      "Masters",
      "Non-Banking",
      "GeneralAccounting",
      "Others",
      "Exceptional Reports",
      "Settings",
      "Modify",
    ],
    Deposit: [
      "Savings Bank",
      "Recurring Deposit",
      "Fixed Deposit",
      "Security Deposit",
      "Pigmy",
    ],
    Loan: ["Loan", "Term Loan", "Cash Credit", "Loan on Deposit", "Loan Against Papers", "OD on Deposit"],
  };

  const subMenuMap = {
    Masters: {
      "A/C Opening": [
        "A/C Opening",
        "A/C Form Printing",
        "Customer Master",
        "Customer KYC swapping",
        "User Authority",
        "Guardian ID Swapping",
        "Update Employee ID",
        "Customer Details",
        "Form Upload",
      ],
      Lockers: [
        "Cabinet Master",
        "Locker Master",
        "Account Opening",
        "LockerTransactions",
        "Locker Operation",
        "Close Locker/Surrender",
        "Last Rent Date Update",
        "FD Lien",
        "Personal Ledger",
        "Cash Book",
        "Rent Due",
        "Locker Statement",
        "Nominee Details",
      ],
      "General Master": [
        "Religion Master",
        "Caste Master",
        "Status Master",
        "Purpose Master",
        "Operation Master",
        "Priority Master",
        "Area Master",
      ],
      "Insurance Master": [
        "Insurance Master Entry",
        "Introducer Master",
        "Customer Updation",
        "Insurance Details",
        "Sent Insurance Details",
      ],
    },
    "Non-Banking": ["Non-Banking Transactions", "Non-Banking Reports"],
    GeneralAccounting: {
      "General Accounting": [
        "Master",
        "General Ledger",
        "Personal Ledger",
        "Branch Master",
        "Transactions",
        "Transaction",
        "Reports",
        "Scroll Report",
        "Transfer Scroll Tally Utility",
        "Summay Scroll Report",
        "Day Book Report",
        "Trail Balance",
        "Balance Sheet",
        "General Ledger",
        "TDS Deduction Ledger wise",
      ],
      " ": [
        "Profit and Loss",
        "Day Book Process",
        "B/S & P/L Process",
        "Receipts & Payments",
        "Cash Book",
        "Transfer Report",
        "Cash Ledger",
        "Vocher Print",
      ],
    },
    Others: {
      Others: [
        "Passbook Printing",
        "Current Status",
        "Year Lock",
        "Passing Officer",
        "Porting LMCS",
        "Speedup",
        "Transaction Locking",
        "Update Balances",
        "Lein Deposit",
        "Space Remove",
        "Contra Transfer",
        "Donation",
        "Donation Lok Kalp Report",
        "RO-HO reports",
        "ClassmShare Reports",
      ],
      "": [
        "A Class Share Holder Details",
        "Fortnightly Report",
        "Expenditure Report",
        "All Expenditure Report",
        "Renewal Report",
        "Maturity List Report",
        "A/C Opening List Report",
        "Balancing Verification Report",
        "KYC Document",
        "Customer List",
        "Withdrawal Report",
        "Maturity List",
        "Matured But Not Withdrawal",
        "Account Opening List",
        "Locker Report Summary",
      ],
      " ": [
        "Locker Rent Due",
        "Locker Statement",
        "Locker Surrender Report",
        "Fresh Deposit",
        "Closed Accounts With Balance",
        "Customer Birthday List",
        "Member & Non-Member Report",
        "Staff Report",
        "Specimen pending list",
        "Pending A/C Opening Form",
        "Uploaded list",
      ],
    },

    ExceptionalReports: {
      "ExceptionalReports": [
        "Exceptional Transactions",
        "Log Reports",
        "Back dated Report",
      ],
    },

    Settings: {
      Settings: [
        "Security Deposit",
        "Speedup",
        "Term Loan",
        "Loan on FD",
        "Change FD Rates",
        "Change LD Sanction Amount",
        "FD Print Lock Settings",
        "Deposit Int. Calc",
        "Ledger Locking",
        "Savings Bank",
        "Recurring Deposit",
        "RD Settings",
        "RD Prematured",
        "Fixed Deposit",
        "FD Settings",
      ],

      " ": ["Rate Master", "FD Prematured"],
    },
    Modify: {
      Modify: [
        "SB Transaction Modify-Delete",
        "RD Transaction Modify-Delete",
        "TL Transaction Modify-Delete",
        "LD Transaction Modify-Delete",
        "Pigmy Transaction Modify-Delete",
        "Pigmy Account Information Modify",
        "FD Account information Modify",
        "OD Transaction Modify",
      ],
    },

    "Savings Bank": {
      "Saving Bank": [
        "SB Transaction",
        "SB Closing",
        "SB Interest Posting Method",
        "Balancing Statement",
        "Balancing Statement Memberwise",
        "Cash Book",
        "Cash Book Summary",
        "Personal Ledger",
        "SB Register",
        "A/C Opening List",
        "A/C Closing List",
        "FD Quarterly Post Int List",
        "SB Interest Paid",
        "Status Details",
        "Summarized Status Details",
      ],
      "": [
        "Interest Certficate",
        "Checking Balance",
        "KYC Compliance Report",
        "Joint Holder Details",
        "Introducer List",
        "Nominee Details",
      ],
    },

    "Recurring Deposit" : {
      "Recurring Deposit": [
      "RD Transaction",
       "RD Interest Posting",
       "Simple Closing",
       "Compound Closing",
       "Compound Closing View",
       "Closing Position",
       "SB to RD Provision Master",
       "SB to RD Posting",
       "SB to RD Posting Delete",
       "Balancing Statement",
       "Balancing Statement Memberwise",
       "Tour Linked RD Statement",
       "Cash Book",
       "Cash Book Summary",
       "Personal Ledger",
      ],
      "" : [
        "A/C Opening List",
        "A/C Closing List",
        "RD Register",
        "A/C Matured List",
        "Status Details",
        "RD Interest Calculation",
        "Recurring Interest Paid Statement",
        "Interest Certficate",
        "Interest Payable Ledger",
        "RD Installment Due List",
        "RD Interest Payable Statement",
        "RD Interest Payabel Pricing",
        "KYC Compliance Report",
        "Maturity Letter",
        "Joint Holdeer Details",
      ],
      " " : [
        "Introducer List",
        "Nominee Details",
      ],
    },

    "Fixed Deposit" : {
      "Fixed Deposit": [
        "FD Closing",
        "FD Closing View",
        "Closing Position",
        "FD Partial Payable",
        "Coupon issue for Travel",
        "TDS view yearly",
        "TDS Deduction Details",
        "Form 15(G/H) Printing",
        "Update 15(G) & 15(H) Form",
        "FD Interest Posting",
        "Quarterly TDS Report",
        "TDS Auto Deduct",
        "SB ECS LD OD Posting Form",
        "Payable",
        "ECS Marking",
      ],

      "" : [
        "FD Int. Tr To LD",
        "Balancing Statement",
        "Schemewise Balancing Statement",
        "Balancing Statement Memberwise",
        "Personal Ledger",
        "Interest Payable Ledger",
        "Customerwise Payable Ledger",
        "Interest Posting Details",
        "Interest Paid List",
        "Interst Certificate",
        "List of Loan on FD",
      ],
    },

    "Security Deposit" : {
      "Security Deposit": [
        "SD Transaction", 
        "SD Closing",
        "SD Interest Calculation",
        "Balance Statement",
        "Cash Book",
        "Cash Book Summary",
        "Personal Ledger",
        "A/C Opened List",
        "A/C Closed List",
      ],
    },
    
    "Pigmy" : {
       "Pigmy": [
        "Agent Creation", 
        "Accounnt Opening",
        "Scheme Master",
        "Daily Transaction",
        "Withdrawal/Closing",
        "Change Date",
        "Pigmy-Customer Linking",
        "Pigmy Interest Calculation",
        "Balance Statement as On",
        "Balancing Confirmation Letter",
        "Balancing Statement TDS",
        "Agentwise as on Bal",
        "Agentwise Cofirmation",
        "Agent/Date Wise",
        "Commission Chart",
      ],
      "" : [
        "Personal Ledger",
        "Monthly Pigmy",
        "Agent Register",
        "Daily Pigmy",
        "Pigmy Sub Ledger",
        "15 Days Balance Summary",
        "15 Days Balance Details",
        "A/C Opened List",
        "A/C Clossed List",
        "Matured A/C List",
        "Interest Certficate",
        "KYC Compliance Report",
        "Nominee Details",
      ],
    },
   
    "Loan" : {
      "Loan": [
        "Loan Application",
      ],
    },
    
    "Term Loan" : {
      "Term Loan": [
        "A/C Opening", 
        "Loan Transaction",
        "Regular Recovery",
        "Regular Rec. Future Calculation",
        "EMI Recovery",
        "Balance Statement",
        "Personal Ledger",
        "Cash Book",
        "Cash Book Summary",
        "Loan Chart",
        "Installment Statement",
        "Installment Due List",
        "Installment Due List Datewise",
        "Insurance Due List",
        "Overdue List",
      ],
      "" : [
        "Closed List",
        "Recovery Statement",
        "Disbursment List",
        "N.P.A Statement",
        "Recovery Analysis",
        "Insurance List",
        "Loan Security Details",
        "Guarantor List",
        "Reminder Notice",
        "Guarantor Notice",
        "Recall Notice",
        "Legal Notice",
      ],
    },

    "Cash Credit" : {
      "Cash Credit": [
        "Account Opening", 
        "Transaction",
        "Cash Credit A/C Closing",
        "Interest Calculation",
        "Balance Statement",
        "Personal Ledger",
        "Disbursement List",
        "OverDue List",
        "Closing List",
        "Status Report",
        "Recovery Statement",
        "Cash Book Report",
      ],
    },

    "Loan on Deposit" : {
      "Loan on Deposit": [
        "Account Opeing", 
        "Recovery",
        "Loan on FD Release",
        "Interest Posting Compound FD",
        "Balance Statement",
        "Personal Ledger",
        "Cash Book",
        "Cash Book Sumamry",
        "Due List",
        "Interest Recieved on Loan",
        "Maturity List",
        "Disbursement List",
        "LD Register",
        "Opening List",
        "Opening Statement",
      ],
    },

    "Loan Against Papers" : {
      "Loan Against Papers" : [
        "Account Opening",
        "Transaction",
        "Recovery",
        "Balance Statement",
        "Personal Ledger",
        "Cash Book",
        "Cash Book Summary",
        "Due List",
        "Interest Recieved on Loan",
        "Maturity List",
        "Disbursment List",
        "LD Register",
        "Opening List",
        "Opening Statement",
        "Closure List",
      ],
    },

    "OD on Deposit" : {
      "OD on Deposit" : [
        "Account Opening",
        "Transaction",
        "OD Closing",
        "Intrest Calculation",
        "Balance Statement",
        "Personal Ledger",
        "Disbursment List",
        "Overdue List",
        "FD Maturity List",
      ],
    },
  };

  const handleMenuItemClick = (item) => {
    switch (item) {
      case "A/C Opening":
        navigate("/account-creation");
        break;
      case "Change Password":
        navigate("/change-pass");
        break;
      case "SignIn/SignUp":
        navigate("/auth-form");
        break;
      default:
        console.log("Clicked item:", item);
    }
  };

  const getDropdownAlignment = (tab) => {
    if (tab === "Menus") return "left-0";
    if (tab === "Deposit") return "left-2 -translate-x-2";
    if (tab === "Loan") return "left-0";
    return "left-0";
  };

  return (
    <div className="relative z-50 w-full">
      {/* Top Info Bar */}
      <div className="absolute left-1/2 w-1/2 bg-white text-xs text-black font-medium flex justify-between px-6 py-2 border-b border-gray-300">
        <div>I-Bank Version 1.25.4</div>
        <div className="flex gap-4 items-center">
          <span>UDYAMBAG</span>
          <span>24-JUL-2025</span>
          <span>ADMIN</span>
          <span
            className="cursor-pointer hover:text-blue-600"
            onClick={() => navigate('/change-pass')}
          >
            Change Password
          </span>
          <span
            className="cursor-pointer hover:text-blue-600"
            onClick={() => navigate('/auth-form')}
          >
            SignIn/SignUp
          </span>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="flex bg-[#2C328B] text-white text-sm font-semibold px-6 py-2">
        {menuTabs.map((tab) => (
          <div
            key={tab}
            className="relative px-4 py-2 cursor-pointer hover:bg-white hover:text-black transition-colors"
            onMouseEnter={() => {
              if (categoryMap[tab]) {
                setVisibleMenu(tab);
                setActiveCategory(categoryMap[tab][0]);
              }
            }}
            onMouseLeave={() => {
              setVisibleMenu(null);
              setActiveCategory(null);
            }}
          >
            <div className="flex items-center gap-1">
              <span>{tab}</span>
              <ChevronDown
                className={`w-8 h-8 transition-transform duration-200 ${
                  visibleMenu === tab ? "rotate-180 text-black" : "text-white"
                }`}
              />
            </div>

            {/* Mega Dropdown */}
            {visibleMenu === tab && categoryMap[tab] && (
              <div
                className={`absolute top-full mt-0 w-[1000px] transform ${getDropdownAlignment(
                  tab
                )} bg-white border border-gray-400 shadow-2xl flex text-black z-50`}
                onMouseEnter={() => setVisibleMenu(tab)}
                onMouseLeave={() => {
                  setVisibleMenu(null);
                  setActiveCategory(null);
                }}
              >
                {/* Left Column - Categories */}
                <div className="w-64 bg-[#F8F9FC] border-r border-gray-200 max-h-[400px] overflow-auto">
                  {categoryMap[tab].map((cat, idx) => (
                    <div key={cat}>
                      <div
                        onMouseEnter={() => setActiveCategory(cat)}
                        className={`flex items-center justify-between px-4 py-2 cursor-pointer transition-colors ${
                          activeCategory === cat
                            ? "bg-white font-semibold text-black"
                            : "text-black hover:bg-gray-100"
                        }`}
                      >
                        <span>{cat}</span>
                        {activeCategory === cat && (
                          <ChevronRight className="w-4 h-4 text-black" />
                        )}
                      </div>
                      {idx !== categoryMap[tab].length - 1 && (
                        <div className="border-b border-gray-200 mx-4" />
                      )}
                    </div>
                  ))}
                </div>

                {/* Right Column - Submenus */}
                <div className="flex-1 p-4 max-h-[400px] overflow-y-auto grid grid-cols-3 gap-4">
                  {Array.isArray(subMenuMap?.[activeCategory]) ? (
                    subMenuMap[activeCategory].map((item, idx) => (
                      <div
                        key={idx}
                        className="py-1 text-gray-900 hover:text-blue-900 cursor-pointer"
                        onClick={() => handleMenuItemClick(item)}
                      >
                        {item}
                      </div>
                    ))
                  ) : typeof subMenuMap?.[activeCategory] === "object" &&
                    subMenuMap[activeCategory] !== null ? (
                    Object.entries(subMenuMap[activeCategory]).map(
                      ([section, items], idx) => (
                        <div key={idx}>
                          <h4 className="font-bold mb-2 text-gray-800">{section}</h4>
                          {items.map((item, index) => (
                            <div
                              key={index}
                              className="py-1 text-gray-900 hover:text-blue-900 cursor-pointer"
                              onClick={() => handleMenuItemClick(item)}
                            >
                              {item}
                            </div>
                          ))}
                        </div>
                      )
                    )
                  ) : (
                    <div className="text-red-500">No submenu available</div>
                  )}
                </div>
              </div>
            )}
          </div>
        ))}
      </nav>
    </div>
  );
};

export default MegaMenu;