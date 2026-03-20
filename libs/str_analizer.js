export function isPasswordValid(password){
    const analysis = analizeText(password)
    let isValid = true
    if (analysis.characters < 8) isValid = false
    if (analysis.numbers === 0) isValid = false
    if (analysis.upperCase === 0) isValid = false
    return isValid
}

export function analizeText(text){
    const { vowels, consonants, numbers, upperCase } = countVowelsNConsonants(text)
    return {
        characters: text.length,
        words: text.trim().split(' ').length,
        vocals: vowels,
        consonants: consonants,
        numbers: numbers,
        upperCase: upperCase
    }
}

function countVowelsNConsonants(text){
    const vowels = 'aeiou'
    const consonants = 'bcdfghjklmnpqrstvwxyz'
    let vowelCount = 0
    let consonantCount = 0
    let numbersCount = 0
    let upperCaseCount = 0

    for (let i = 0; i < text.length; i++) {
        if (vowels.includes(text[i].toLowerCase())) {
            vowelCount++
        } else if (consonants.includes(text[i].toLowerCase())) {
            consonantCount++
        } else if (!isNaN(text[i]) && text[i] !== ' ') {
            numbersCount++
        }
        if (text[i] === text[i].toUpperCase() && text[i] !== text[i].toLowerCase()) {
            upperCaseCount++
        }
    }

    return { vowels: vowelCount, consonants: consonantCount, numbers: numbersCount, upperCase: upperCaseCount }
}