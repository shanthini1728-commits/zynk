// Add a company by copying a line. Fill hrEmail only with an address the company publishes for recruitment.
// careers: true means the link is a careers page; false means the main website.
const C = (name, url, cities, careers = false, hrEmail = "") => ({ name, url, cities: cities.split(","), careers, hrEmail });
const COMPANIES = [
  C("TCS","https://www.tcs.com/content/tcs/global/en/careers/india","Chennai,Bengaluru,Hyderabad,Pune,Mumbai,Coimbatore,Kochi,Delhi NCR,Kolkata",true),
  C("Infosys","https://career.infosys.com/joblist","Bengaluru,Chennai,Hyderabad,Pune,Mysuru,Coimbatore",true),
  C("Wipro","https://careers.wipro.com/go/India/9649255/","Bengaluru,Chennai,Hyderabad,Pune,Coimbatore,Kochi",true),
  C("Cognizant","https://careers.cognizant.com/in/en","Chennai,Bengaluru,Hyderabad,Pune,Coimbatore,Kochi,Kolkata",true),
  C("Accenture","https://accenture.com/content/acom/in-en/careers/explore-careers/area-of-interest/technology-careers","Bengaluru,Chennai,Hyderabad,Pune,Mumbai,Delhi NCR,Coimbatore",true),
  C("HCLTech","https://www.hcltech.com","Chennai,Bengaluru,Hyderabad,Delhi NCR,Madurai,Pune"),
  C("Tech Mahindra","https://www.techmahindra.com","Pune,Hyderabad,Chennai,Bengaluru"),
  C("Capgemini","https://www.capgemini.com","Bengaluru,Chennai,Hyderabad,Pune,Mumbai"),
  C("IBM","https://www.ibm.com","Bengaluru,Hyderabad,Pune,Kochi,Delhi NCR"),
  C("Oracle","https://www.oracle.com","Bengaluru,Hyderabad,Chennai,Pune,Mumbai"),
  C("Microsoft","https://www.microsoft.com","Hyderabad,Bengaluru,Delhi NCR"),
  C("Google","https://www.google.com/about/careers","Bengaluru,Hyderabad,Delhi NCR,Mumbai,Pune",true),
  C("Amazon","https://www.amazon.jobs","Bengaluru,Hyderabad,Chennai,Delhi NCR",true),
  C("Deloitte","https://www.deloitte.com","Bengaluru,Hyderabad,Mumbai,Delhi NCR,Chennai"),
  C("LTIMindtree","https://www.ltimindtree.com","Bengaluru,Chennai,Mumbai,Pune,Hyderabad"),
  C("Mphasis","https://www.mphasis.com","Bengaluru,Chennai,Pune"),
  C("Zoho","https://www.zoho.com/careers","Chennai,Tenkasi",true),
  C("Freshworks","https://www.freshworks.com","Chennai,Bengaluru,Hyderabad"),
  C("SAP","https://www.sap.com","Bengaluru,Delhi NCR,Mumbai,Pune"),
  C("Cisco","https://www.cisco.com","Bengaluru,Chennai,Pune")
];
