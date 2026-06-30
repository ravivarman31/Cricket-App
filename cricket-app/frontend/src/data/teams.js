const teams = [
  {
    name: "CSK",
    players: [
      { name: "MS Dhoni", role: "Wicket Keeper" },
      { name: "Ruturaj Gaikwad", role: "Batsman" },
      { name: "Shivam Dube", role: "All Rounder" },
      { name: "Ravindra Jadeja", role: "All Rounder" },
      { name: "Matheesha Pathirana", role: "Bowler" },
      { name: "Deepak Chahar", role: "Bowler" },
      { name: "Ajinkya Rahane", role: "Batsman" },
      { name: "Devon Conway", role: "Batsman" },
      { name: "Mitchell Santner", role: "All Rounder" },
      { name: "Shardul Thakur", role: "Bowler" },
      { name: "Tushar Deshpande", role: "Bowler" },
      { name: "Sameer Rizvi", role: "Batsman" }
    ]
  },
  {
    name: "RCB",
    players: [
      { name: "Dinesh Karthik", role: "Wicket Keeper" },
      { name: "Virat Kohli", role: "Batsman" },
      { name: "Faf du Plessis", role: "Batsman" },
      { name: "Glenn Maxwell", role: "All Rounder" },
      { name: "Cameron Green", role: "All Rounder" },
      { name: "Mohammed Siraj", role: "Bowler" },
      { name: "Yash Dayal", role: "Bowler" },
      { name: "Rajat Patidar", role: "Batsman" },
      { name: "Will Jacks", role: "All Rounder" },
      { name: "Lockie Ferguson", role: "Bowler" },
      { name: "Karn Sharma", role: "Bowler" },
      { name: "Anuj Rawat", role: "Wicket Keeper" }
    ]
  },
  {
    name: "MI",
    players: [
      { name: "Ishan Kishan", role: "Wicket Keeper" },
      { name: "Rohit Sharma", role: "Batsman" },
      { name: "Suryakumar Yadav", role: "Batsman" },
      { name: "Hardik Pandya", role: "All Rounder" },
      { name: "Jasprit Bumrah", role: "Bowler" },
      { name: "Gerald Coetzee", role: "Bowler" },
      { name: "Piyush Chawla", role: "Bowler" },
      { name: "Tilak Varma", role: "Batsman" },
      { name: "Tim David", role: "Batsman" },
      { name: "Romario Shepherd", role: "All Rounder" },
      { name: "Mohammad Nabi", role: "All Rounder" },
      { name: "Akash Madhwal", role: "Bowler" }
    ]
  },
  {
    name: "KKR",
    players: [
      { name: "Phil Salt", role: "Wicket Keeper" },
      { name: "Shreyas Iyer", role: "Batsman" },
      { name: "Rinku Singh", role: "Batsman" },
      { name: "Venkatesh Iyer", role: "Batsman" },
      { name: "Sunil Narine", role: "All Rounder" },
      { name: "Andre Russell", role: "All Rounder" },
      { name: "Mitchell Starc", role: "Bowler" },
      { name: "Varun Chakaravarthy", role: "Bowler" },
      { name: "Harshit Rana", role: "Bowler" },
      { name: "Vaibhav Arora", role: "Bowler" },
      { name: "Ramandeep Singh", role: "All Rounder" },
      { name: "Rahmanullah Gurbaz", role: "Wicket Keeper" }
    ]
  },
  {
    name: "SRH",
    players: [
      { name: "Heinrich Klaasen", role: "Wicket Keeper" },
      { name: "Travis Head", role: "Batsman" },
      { name: "Abhishek Sharma", role: "Batsman" },
      { name: "Aiden Markram", role: "Batsman" },
      { name: "Nitish Kumar Reddy", role: "All Rounder" },
      { name: "Pat Cummins", role: "Bowler" },
      { name: "Bhuvneshwar Kumar", role: "Bowler" },
      { name: "T Natarajan", role: "Bowler" },
      { name: "Mayank Markande", role: "Bowler" },
      { name: "Shahbaz Ahmed", role: "All Rounder" },
      { name: "Abdul Samad", role: "Batsman" },
      { name: "Rahul Tripathi", role: "Batsman" }
    ]
  },
  {
    name: "GT",
    players: [
      { name: "Wriddhiman Saha", role: "Wicket Keeper" },
      { name: "Shubman Gill", role: "Batsman" },
      { name: "Sai Sudharsan", role: "Batsman" },
      { name: "David Miller", role: "Batsman" },
      { name: "Azmatullah Omarzai", role: "All Rounder" },
      { name: "Rahul Tewatia", role: "All Rounder" },
      { name: "Rashid Khan", role: "Bowler" },
      { name: "Mohit Sharma", role: "Bowler" },
      { name: "Spencer Johnson", role: "Bowler" },
      { name: "Umesh Yadav", role: "Bowler" },
      { name: "Vijay Shankar", role: "All Rounder" },
      { name: "Matthew Wade", role: "Wicket Keeper" }
    ]
  },




  {
    name: "LSG",
    players: [
      { name: "Rishab Pant", role: "Wicket Keeper" },
      { name: "Nicholas Pooran", role: "Wicket Keeper" },
      { name: "Josh Inglis", role: "Wicket Keeper" },
      { name: "Ayush Badoni", role: "Batsman" },
      { name: "Abdul Samad", role: "Batsman" },
      { name: "Mitchell Marsh", role: "Batsman" },
      { name: "Aiden Markram", role: "All Rounder" },
      { name: "shabaz Ahmad", role: "All Rounder" },
      { name: "Mohisin Khan", role: "Bowler" },
      { name: "Prince Yadav", role: "Bowler" },
      { name: "Mayank Yadav", role: "Bowler" },
      { name: "Mohammad Shami", role: "Bowler" },

    ]
  },


  {
    name:"RR",
    players: [

       { name: "Dhuruv Jurel", role: "Wicket Keeper" },
      { name: "Don Ferrirea", role: "Wicket Keeper" },
      { name: "Vaibav Soorvanshi", role: "Batsman" },
      { name: "Yashasi Jaiswal", role: "Batsman" },
      { name: "Shimron Hetmyer", role: "Batsman" },
      { name: "Riyan Parag(c)", role: "All Rounder" },
      { name: "Ravindra Jadeja", role: "All Rounder" },
      { name: "Jofra Archer", role: "Bowler" },
      { name: "Ravi Bishnoi", role: "Bowler" },
      { name: "Tushar Despane", role: "Bowler" },
      { name: "Sandeep Sharma", role: "Bowler" },

    





    ]


  },



  {
    name:"PUN",
    players: [

       { name: "Prabsimran singh", role: "Wicket Keeper" },
      { name: "Priyansh Arya", role: "Batsman" },
      { name: "Sherayas Iyer(c)", role: "Batsman" },
      { name: "Nehal Wadhera", role: "Batsman" },
      { name: "Marco Stoinis", role: "All Rounder" },
      { name: "Marco Jansen", role: "All Rounder" },
      { name: "Shandh Singh", role: "All Rounder" },
      { name: "Cooper Cornally", role: "All Rounder" },
      { name: "Azmattula Omarazai", role: "All Rounder" },
      { name: "Lockei Fergusan", role: "Bowler" },
      { name: "Yuzendra Chachal", role: "Bowler" },
      { name: "Ashdeep Singh", role: "Bowler" },
      { name: "Harpreet Brar", role: "Bowler" },


    ]


  },

  

  {
    name:"Dc",
    players: [

       { name: "KL Rahul", role: "Wicket Keeper" },
      { name: "Abishek Porel", role: "Wicket Keeper" },
      { name: "Sameer Rizvi", role: "Batsman" },
      { name: "Tristan Stubbs", role: "Batsman" },
      { name: "David Miller", role: "Batsman" },
      { name: "Nithish Rana", role: "All Rounder" },
      { name: "Axar Patel(C)", role: "All Rounder" },
      { name: "Kyle Jamieson", role: "All Rounder" },
      { name: "Mitchell Starc", role: "Bowler" },
      { name: "Lungi Ngidi", role: "Bowler" },
      { name: "Kuldeep Yadav", role: "Bowler" },
      { name: "Natrajan", role: "Bowler" },


    ]


  }




];




export default teams;