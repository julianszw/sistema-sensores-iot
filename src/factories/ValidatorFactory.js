const LecturaValidator = require('../validators/LecturaValidator');

class ValidatorFactory {
    constructor() {
        this.lecturaValidator = null;
    }

    getLecturaValidator() {
        if (!this.lecturaValidator) {
            this.lecturaValidator = new LecturaValidator();
        }
        return this.lecturaValidator;
    }
}

module.exports = new ValidatorFactory();
