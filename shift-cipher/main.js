class ShiftCipher {
    constructor(amountOfShift) {
        this.amountOfShift = amountOfShift;
    }
    encrypt(text) {
        let textArr = text.toUpperCase().split("");
        let copyTextArr = [...textArr]
        let currentLetterChange;
        const A = 'A'.charCodeAt(0)
        const Z = 'Z'.charCodeAt(0)
        for(let i = 0; i<textArr.length; i++) {
            let buffer;
            if(textArr[i].charCodeAt(0) >= A && textArr[i].charCodeAt(0) <= Z) {
                if((textArr[i].charCodeAt(0) + this.amountOfShift) > Z) {
                    buffer = (textArr[i].charCodeAt(0) + this.amountOfShift) - Z
                    currentLetterChange = String.fromCharCode((A-1) + buffer)
                    copyTextArr.splice(i, 1, currentLetterChange)
                } else {
                    currentLetterChange = String.fromCharCode((textArr[i].charCodeAt(0) + this.amountOfShift))
                    copyTextArr.splice(i, 1, currentLetterChange)
                }

            }
        }
        textArr = copyTextArr.join("")
        return textArr.toUpperCase()
    }
    decrypt(text) {
        let textArr = text.toUpperCase().split("");
        let copyTextArr = [...textArr]
        let currentLetterChange;
        const A = 'A'.charCodeAt(0)
        const Z = 'Z'.charCodeAt(0)
        for(let i = 0; i<textArr.length; i++) {
            let buffer;
            if(textArr[i].charCodeAt(0) >= A && textArr[i].charCodeAt(0) <= Z) {
                if((textArr[i].charCodeAt(0) - this.amountOfShift) < A) {
                    buffer = A - (textArr[i].charCodeAt(0) - this.amountOfShift)
                    currentLetterChange = String.fromCharCode((Z+1) - buffer)
                    copyTextArr.splice(i, 1, currentLetterChange)
                } else {
                    currentLetterChange = String.fromCharCode((textArr[i].charCodeAt(0) - this.amountOfShift))
                    copyTextArr.splice(i, 1, currentLetterChange)
                }

            }
        }
        textArr = copyTextArr.join("")
        return textArr.toLowerCase()
    }
}

const cipher = new ShiftCipher(1);
console.log(cipher.encrypt('AAAAAA [[[['));
console.log(cipher.decrypt('BBBBBB [[[['));

