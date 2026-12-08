const characterArrays = {
	lowercaseLettersArray: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j',
		'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z'],
	uppercaseLettersArray: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J',
		'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z'],
	numbersArray: ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'],
	symbolsArray: ['!', '@', '#', '$', '%', '^', '&', '*', '(', ')', '-',
		'_', '=', '+', '[', ']', '{', '}', ';', ':', ',', '.', '?'],
};
const strengthText = ['Miserable', 'Weak', 'Poor', 'Medium', 'Strong'];

const getPercentage = (min, value, max) => {
	return ((value - min) / (max - min)) * 100;
}
const appendArray = (originalArray, appendedArray) => [...originalArray, ...characterArrays[appendedArray]];

const getRandomIndex = (limit) => {
	if (limit < 1) return;
	const maxUnbiased = Math.floor(0x100000000 / limit) * (limit);
	let array, randomValue;
	do {
		array = crypto.getRandomValues(new Uint32Array(1));
		randomValue = array[0];
	} while (randomValue >= maxUnbiased);

	return randomValue % limit;
}

const generatePassword = (characterArray, length) => {
	let passwordCharacters = [];
	for (let i = 0; i < length; i++) {
		passwordCharacters.push(characterArray[getRandomIndex(characterArray.length)]);
	}
	return passwordCharacters.join('');
}

const getPasswordStrength = (password) => {
	return zxcvbn(password).score;
}

// ------  State Management  ------
const initialState = {
	characterArray: [],
	charactersAllowed: {
		uppercaseLetters: false,
		lowercaseLetters: false,
		numbers: false,
		symbols: false,
	},
	error: {
		error: false,
		value: '',
	},
	lengthSliderProgress: 0,
	lengthValue: 0,
	defaultPassword: true,
	password: 'P4$5W0rD!',
	passwordStrength: 0,
}


const stateReducer = (origState, action) => {
	switch (action.type) {
		case 'BROWSER_ERROR':
			return {
				...origState,
				error: { error: !!action.value, value: action.value.message }
			}
		case 'GENERATE_PASSWORD':
			if (origState.lengthValue <= 0 || origState.characterArray.length <= 0) return origState;
			let characterArray = [...origState.characterArray];
			let password = generatePassword(characterArray, origState.lengthValue);
			let passwordRating = getPasswordStrength(password);
			return {
				...origState,
				defaultPassword: false,
				password: password,
				passwordStrength: passwordRating,
			}
		case 'UPDATE_ALLOWED_CHARACTERS':
			return {
				...origState,
				charactersAllowed: {
					...origState.charactersAllowed,
					...action.value,
				}
			}
		case 'UPDATE_CHARACTER_ARRAY':
			let array = [];
			for (const allowedCharacters of Object.entries(origState.charactersAllowed)) {
				if (allowedCharacters[1]) {
					array = appendArray(array, `${allowedCharacters[0]}Array`);
				}
			}
			return {
				...origState,
				characterArray: array,
			}
		case 'UPDATE_LENGTH_SLIDER':
			return {
				...origState,
				lengthSliderProgress: Number(action.value),
				lengthValue: Number(action.value),
			};
		default:
			return origState;
	}
}

// ------  DOM Manipulation  ------
const dom = {
	form: document.getElementById("password-options-form"),
	generatedPasswordBox: document.querySelector('.output'),
	generatedPasswordText: document.querySelector('.output > span'),
	copyButton: document.querySelector('.copy-button'),
	browserError: document.querySelector('.browser-error'),
	errorSpan: document.querySelector('.default-text'),
	errorText: document.querySelector('.error-text'),
	lengthSlider: document.getElementById("character-length"),
	lengthValue: document.querySelector('label[for="character-length"]'),
	includeUppercaseLetters: document.getElementById('include-uppercase'),
	includeLowercaseLetters: document.getElementById('include-lowercase'),
	includeNumbers: document.getElementById('include-numbers'),
	includeSymbols: document.getElementById('include-symbols'),
	strengthText: document.querySelector('label[for="password-strength"]'),
	strengthMeter: document.getElementById('password-strength'),
	generatePassword: document.querySelector('.generate-password-button'),
}

const getViewModel = (state) => {
	const lengthSliderPercentage = Number(getPercentage(dom.lengthSlider.min, state.lengthSliderProgress, dom.lengthSlider.max)) || 0;
	return {
		error: state.error,
		lengthPercentage: lengthSliderPercentage,
		lengthValue: state.lengthValue,
		defaultPassword: state.defaultPassword,
		password: state.password,
		strengthText: strengthText[state.passwordStrength],
		strengthMeter: state.passwordStrength,
	}
}

const updateDOM = (viewModel) => {
	if (viewModel.error.error) {
		dom.errorSpan.textContent = 'An error was encountered when copying the password to the clipboard. Password not copied!';
		dom.errorText.textContent = viewModel.error.value;
	} else {
		dom.errorSpan.textContent = '';
		dom.errorText.textContent = '';
	}
	if (!viewModel.defaultPassword) {
		dom.generatedPasswordBox.classList.remove('default-value');
	}
	dom.generatedPasswordText.textContent = viewModel.password;
	dom.lengthSlider.style.setProperty('--progress', `${viewModel.lengthPercentage}%`);
	dom.lengthValue.dataset.length = viewModel.lengthValue;
	dom.strengthText.textContent = viewModel.defaultPassword ? '' : viewModel.strengthText;
	dom.strengthMeter.value = viewModel.strengthMeter;
}

// ------  Event Listeners and Dispatcher  ------
let currentState = initialState;

const dispatch = (action) => {
	currentState = stateReducer(currentState, action);
	const viewModel = getViewModel(currentState);
	updateDOM(viewModel);
}

dom.copyButton.addEventListener('click', (e) => {
	if (navigator.clipboard && window.isSecureContext) {
		navigator.clipboard.writeText(dom.generatedPasswordText.textContent).then(() => {
			dom.copyButton.classList.add('copied');
			dom.copyButton.querySelector('.visually-hidden').textContent = "Copied to clipboard";
		}).catch((error) => {
			dom.browserError.dataset.activeError = true;
			console.error(error);
			dispatch({ type: 'BROWSER_ERROR', value: error })
		})
	} else {
		dispatch({ type: 'BROWSER_ERROR', value: 'navigator.clipboard is unavailable or the window is not in a secure context' });
	}
});
dom.browserError.addEventListener('click', () => {
	dom.browserError.dataset.activeError = false;
	dispatch({ type: 'BROWSER_ERROR', value: '' });
})
dom.lengthSlider.addEventListener('input', (e) =>
	dispatch({ type: 'UPDATE_LENGTH_SLIDER', value: e.target.value }))
dom.includeUppercaseLetters.addEventListener('change', (e) =>
	dispatch({ type: `UPDATE_ALLOWED_CHARACTERS`, value: { uppercaseLetters: e.target.checked } }))
dom.includeLowercaseLetters.addEventListener('change', (e) =>
	dispatch({ type: `UPDATE_ALLOWED_CHARACTERS`, value: { lowercaseLetters: e.target.checked } }))
dom.includeNumbers.addEventListener('change', (e) =>
	dispatch({ type: `UPDATE_ALLOWED_CHARACTERS`, value: { numbers: e.target.checked } }))
dom.includeSymbols.addEventListener('change', (e) =>
	dispatch({ type: `UPDATE_ALLOWED_CHARACTERS`, value: { symbols: e.target.checked } }))
dom.form.addEventListener('submit', (e) => {
	e.preventDefault();
	dispatch({ type: 'UPDATE_CHARACTER_ARRAY' });
	dispatch({ type: 'GENERATE_PASSWORD' });
})

dispatch({ type: '', value: '' });
