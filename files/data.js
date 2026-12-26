// Edit this file to add notes and questions.
// Each question: ["Question", "Correct answer", "Wrong", "Wrong"]
const SUBJECTS = {
current:{name:"Current Affairs",color:"#c2410c",notes:["Daily digests are coming soon."],quiz:[]},
polity:{name:"Polity",color:"#5b3fd6",notes:["The Constitution came into force on 26 January 1950.","Article 17 abolishes untouchability.","Article 21 protects life and personal liberty."],quiz:[
["When did the Constitution come into force?","26 January 1950","15 August 1947","26 November 1949"],
["Which Article abolishes untouchability?","Article 17","Article 14","Article 21"],
["Minimum age to become President of India?","35 years","25 years","30 years"]]},
history:{name:"History",color:"#a1275a",notes:["The Battle of Plassey was fought in 1757.","The Indian National Congress was founded in 1885.","The Quit India Movement began in 1942."],quiz:[
["When was the Battle of Plassey?","1757","1764","1857"],
["When was the Indian National Congress founded?","1885","1905","1919"],
["When did the Quit India Movement begin?","1942","1930","1920"]]},
geography:{name:"Geography",color:"#147a52",notes:["Rajasthan is the largest state by area.","Goa is the smallest state by area.","The Tropic of Cancer passes through 8 Indian states."],quiz:[
["Largest state by area?","Rajasthan","Madhya Pradesh","Maharashtra"],
["Smallest state by area?","Goa","Sikkim","Tripura"],
["The Tropic of Cancer passes through how many Indian states?","8","6","10"]]},
economy:{name:"Economy",color:"#0b6e8a",notes:["The RBI was established in 1935.","GST began on 1 July 2017.","SEBI regulates the securities market."],quiz:[
["When was the RBI established?","1935","1947","1950"],
["When did GST begin?","1 July 2017","1 April 2016","1 January 2018"],
["Who regulates the securities market?","SEBI","NABARD","IRDAI"]]},
science:{name:"Science",color:"#1d5fc4",notes:["The SI unit of force is the newton.","Lack of vitamin C causes scurvy.","Mitochondria are the powerhouse of the cell."],quiz:[
["SI unit of force?","Newton","Joule","Watt"],
["Lack of which vitamin causes scurvy?","Vitamin C","Vitamin A","Vitamin D"],
["Powerhouse of the cell?","Mitochondria","Nucleus","Ribosome"]]},
maths:{name:"Maths",color:"#7a3e9d",notes:["Average = sum ÷ number of items.","Simple interest = P × R × T ÷ 100.","Speed = distance ÷ time."],quiz:[
["What is 15% of 200?","30","15","35"],
["Simple interest on ₹1000 at 5% for 2 years?","₹100","₹50","₹200"],
["Average of 10, 20 and 30?","20","15","25"]]},
reasoning:{name:"Reasoning",color:"#8a5a00",notes:["In series, check differences, ratios and squares.","In coding, compare letter positions."],quiz:[
["2, 4, 8, 16, ?","32","24","20"],
["If CAT is DBU, then DOG is?","EPH","CNF","EPI"],
["Find the odd one out.","Potato","Apple","Mango"]]},
english:{name:"English",color:"#9f2d2d",notes:["A synonym has a similar meaning.","An antonym has the opposite meaning.","Use 'an' before a vowel sound: an hour."],quiz:[
["Synonym of 'rapid'?","Fast","Slow","Weak"],
["Antonym of 'ancient'?","Modern","Old","Historic"],
["Choose the correct spelling.","Accommodate","Accomodate","Acommodate"]]}
};
