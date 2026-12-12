use("CrudDB");

db.createCollection("xyz")


// CREATE

// db.xyz.insertOne({
//     name: "Raghav ka web dev",
//     Price: 20000,
//     assignments: 12,
//     projects: 45
// })

// db.xyz.insertMany([
//   {
//     name: "Web Dev Course 1",
//     Price: 29615,
//     assignments: 10,
//     projects: 47
//   },
//   {
//     name: "Web Dev Course 2",
//     Price: 28843,
//     assignments: 13,
//     projects: 30
//   },
//   {
//     name: "Web Dev Course 3",
//     Price: 26997,
//     assignments: 18,
//     projects: 35
//   },
//   {
//     name: "Web Dev Course 4",
//     Price: 23884,
//     assignments: 19,
//     projects: 36
//   },
//   {
//     name: "Web Dev Course 5",
//     Price: 19340,
//     assignments: 10,
//     projects: 37
//   },
//   {
//     name: "Web Dev Course 6",
//     Price: 28742,
//     assignments: 13,
//     projects: 31
//   },
//   {
//     name: "Web Dev Course 7",
//     Price: 24861,
//     assignments: 15,
//     projects: 60
//   },
//   {
//     name: "Web Dev Course 8",
//     Price: 27989,
//     assignments: 10,
//     projects: 42
//   },
//   {
//     name: "Web Dev Course 9",
//     Price: 18733,
//     assignments: 16,
//     projects: 53
//   },
//   {
//     name: "Web Dev Course 10",
//     Price: 21835,
//     assignments: 18,
//     projects: 39
//   }
// ])

// READ

// let a = db.xyz.find({Price: 20000});
// // let a = db.xyz.findOne({Price: 20000});
// console.log(a.toArray());

// UPDATE

// db.xyz.updateOne({Price: 20000}, {$set:{Price: 0}});
// db.xyz.updateMany({Price: 20000}, {$set:{Price: 0}});

// DELETE

db.xyz.deleteOne({Price: 0});
db.xyz.deleteMany({Price: 0});