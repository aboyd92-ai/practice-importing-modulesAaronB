const fs = require('fs');


// Writes tasks to a file in JSON format
function saveTasks(filePath, tasks) {
    fs.writeFileSync('./tasks.json', JSON.stringify(tasks, null, 2), 'utf8');
}

// Reads and parses the tasks from the file - if file doesn't exist, return empty array
function loadTasks(filePath) {
    // Checks if file exists if not returns empty array
    let tempTasks = [];
    if(!fs.existsSync('tasks.json')) {
        return tempTasks;
    }

    // Reads and parses tasks from file if file exists
    tempTasks = fs.readFileSync(filePath, 'utf-8');
    return tempTasks;
}

module.exports = {saveTasks, loadTasks};