const express = require('express');
const app = express();

app.use(express.json());

const createAlternatingCapsString = (inputStr) => {
    const reversedStr = inputStr.split('').reverse().join('');
    let finalStr = '';
    for (let i = 0; i < reversedStr.length; i++) {
        finalStr += (i % 2 === 0) ? reversedStr[i].toUpperCase() : reversedStr[i].toLowerCase();
    }
    return finalStr;
};

const myFullName = "shrey_keyal";
const myDobDDMMYYYY = "19062004";
const myEmail = "shreykeyal34@gmail.com";
const myRollNumber = "22BCE3776";

app.post('/bfhl', (req, res) => {
    try {
        const { data } = req.body;

        if (!Array.isArray(data)) {
            return res.status(400).json({
                is_success: false,
                user_id: `${myFullName}_${myDobDDMMYYYY}`,
                error_message: "The 'data' field is required and must be an array."
            });
        }

        const oddNumbers = [];
        const evenNumbers = [];
        const alphabets = [];
        const specialChars = [];
        let totalSum = 0;

        for (const entry of data) {
            if (/^-?\d+$/.test(entry)) {
                const num = Number(entry);
                if (num % 2 === 0) {
                    evenNumbers.push(entry);
                } else {
                    oddNumbers.push(entry);
                }
                totalSum += num;
            } 
            else if (/^[a-zA-Z]+$/.test(entry)) {
                alphabets.push(entry.toUpperCase());
            } 
            else {
                specialChars.push(entry);
            }
        }

        const alphabetString = alphabets.join('');
        const finalResponse = {
            is_success: true,
            user_id: `${myFullName}_${myDobDDMMYYYY}`,
            email: myEmail,
            roll_number: myRollNumber,
            odd_numbers: oddNumbers,
            even_numbers: evenNumbers,
            alphabets: alphabets,
            special_characters: specialChars,
            sum: String(totalSum),
            concat_string: createAlternatingCapsString(alphabetString)
        };

        return res.status(200).json(finalResponse);

    } catch (err) {
        return res.status(500).json({
            is_success: false,
            user_id: `${myFullName}_${myDobDDMMYYYY}`,
            error_message: "An unexpected error occurred on the server."
        });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
