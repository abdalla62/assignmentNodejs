const { MongoClient } = require('mongodb');
const client = new MongoClient('mongodb://localhost:27017');

//  client.connect()   
//     .then(() => {
//         console.log('Connected to MongoDB');
        
//     })
//     .catch(err => {
//         console.error('Error connecting to MongoDb', err);
//     })
//     .finally(() => {
//         client.close();
//     });

async function run() {
    try {
        await client.connect();
        console.log('Connected to MongoDB');

        const db = client.db('university');
        const students = db.collection('students');
            // --- Insert One Example 
        const result = await students.insertOne({
            name: "Abdullahi",
            age: 21,
            department: "Computer Science",
            year: 2
        });
        console.log('Insert Result:', result);

        //--- using Insert Many 
        const insertMany = await students.insertMany([

            { name: "Mohamed", age: 22, department: "Computer Application", year: 3 },
            { name: "Hawa", age: 20, department: "Computer Networking", year: 1 },
             { name: "Osman", age: 23, department: "Computer Multimedia", year: 1 },
               { name: "Fatima", age: 19, department: "Computer Application", year: 2 },

        ]);

         console.log("Inserted Many count:", insertMany.insertedCount);

         //find All Students
         const allStudents = await students.find().toArray();
         console.log("All Students:", allStudents);

         //find with Condition
            const csStudents = await students.find({ department: "Computer Applicaton" }).toArray();
            console.log("Computer Application students:", csStudents);

            //find with projection only name & departments
            const projectedStudents = await students.find({}, { projection: { name: 1, department: 1, _id: 0 } }).toArray();
            console.log(" Name + Departmets:", projectedStudents);

            // Update One Example
        const updateOne = await students.updateOne(
            { name: "Abdullahi" }, // condition
            { $set: { year: 4 } } // update
        );
        console.log("Update One:", updateOne.modifiedCount);

        // update Many Example
        const updateMany = await students.updateMany(
            {  year: 4 },  
            { $set:  {status: "active"} }  
        );
        console.log("Updated Many:", updateMany.modifiedCount);

        // Delete One Example
        const deleteOne = await students.deleteOne({ name: "Osman" });
        console.log("Deleted One:", deleteOne.deletedCount);

        // Delete Many Example
        const deleteMany = await students.deleteMany({department: "Computer Networking" });
        console.log("Deleted Many:", deleteMany.deletedCount);
    
    } catch (err) {
           console.error('Error connecting to MongoDB', err);
    } finally {
        await client.close();
    }
}

run();
