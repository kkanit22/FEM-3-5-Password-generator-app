
console.log(zxcvbn('Tr0ub4dour&3'));

const getPercentage = (min, value, max) => {
	return ((value - min) / (max - min)) * 100;
}


// ------  State Management  ------
const initialState = {
	lengthSliderProgress: 0,
	lengthValue: 0,
}

const stateReducer = (origState, action) => {
	switch (action.type) {
		case 'UPDATE_LENGTH_SLIDER':
			return { ...origState,
				lengthSliderProgress: Number(action.value),
				lengthValue: Number(action.value),
			};
		default:
			return origState;
	}
}

// ------  DOM Manipulation  ------
const dom = {
	lengthSlider: document.getElementById("character-length"),
	lengthValue: document.querySelector('label[for="character-length"]'),
}

const getViewModel = (state) => {
	const lengthSliderPercentage = Number(getPercentage(dom.lengthSlider.min, state.lengthSliderProgress, dom.lengthSlider.max)) || 0;
	return {
		lengthPercentage: lengthSliderPercentage,
		lengthValue: state.lengthValue,
	}
}

const updateDOM = (viewModel) => {
	dom.lengthSlider.style.setProperty('--progress', `${viewModel.lengthPercentage}%`);
	dom.lengthValue.dataset.length = viewModel.lengthValue;
}

// ------  Event Listeners and Dispatcher  ------
let currentState = initialState;

const dispatch = (action) => {
	currentState = stateReducer(currentState, action);
	const viewModel = getViewModel(currentState);
	updateDOM(viewModel);
}

dom.lengthSlider.addEventListener('input', (e) => dispatch({type: 'UPDATE_LENGTH_SLIDER', value: e.target.value}))