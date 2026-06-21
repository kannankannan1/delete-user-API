const express = require('express');
const app = express();

app.use(express.json());

// Sample users array
let users = [
    { id: 1, name: 'John' },
    { id: 2, name: 'Alice' },
    { id: 3, name: 'Bob' }
];

// DELETE API to remove a user by ID
app.delete('/users/:id', (req, res) => {
    const userId = parseInt(req.params.id);

    const userIndex = users.findIndex(user => user.id === userId);

    if (userIndex === -1) {
        return res.status(404).json({
            message: 'User not found'
        });
    }

    users.splice(userIndex, 1);

    res.status(200).json({
        message: 'User deleted successfully'
    });
});

app.listen(3000, () => {
    console.log('Server running on port 3000');
});
