# React State Management Notes

never modify the state directly because react will not re-render the component
use setState(class components) to modify the state property
    -->Everytime state property changes using setState react re-renders the component
    -->whenever need to execute code after state changes don't place it below setState instead place it as callback function inside the setState arguments

Batching->
if you call setState multiple times it will consider as single call ->
because React combines(batches) many setState calls into one to be faster.
    example if you do setState three times quickly, React might only update once
    for example
    this.setState({ count: this.state.count + 1 });
    this.setState({ count: this.state.count + 1 });
    this.setState({ count: this.state.count + 1 });

count goes up by only one

use this it makes count go up by 3
this.setState((prevState) => ({ count: prevState.count + 1 }));
this.setState((prevState) => ({ count: prevState.count + 1 }));
this.setState((prevState) => ({ count: prevState.count + 1 }));
when you have to update state based on previous state pass prevstate as function with argument
function has access to previous state which is used to calculate the new state

React focus on fast and efficient. If it re-renders the component every time setState is called, the app would slow down when making many updates quickly.

So instead, React waits a moment to collect all setState calls made during the same event or lifecycle step, then:

Combines them into one update

Renders once instead of many times

This is called batching.

binding event handlers approaches

    1->onClick={this.eventHandler.bind(this)}    //generates newer handlers on every re-render ->performance issue in large applications
    2->onClick={() => this.eventHandler()}       //this also has performance implications
    3->onClick={this.eventHandler}   ->inside constructor-> add this this.evenHandler=this.eventHandler.bind(this) -> binds one time when constructor is called
    4->use arrow function as class property for eventHandler instead of using normal functions because arrow functions doesn't have their own this context it gets it from the outer scope

    approach 3 and 4 are optimal

Conditional rendering->
    4 ways:
        1.if/else
        2.element variables
        3.ternary conditional operator
        4.short circuit operator

styling in react
    ->regular css stylesheets
    ->inline styling
    ->css modules
    ->css in js libraries

    *css modules are locally scoped so it doesnt apply to child components by default
    whereas in regular stylesheets it happes and might leadto css conflicts

useState
    ->lets you add state to functional components
    ->useState returns an array with 2 elements
        ->1.current value of the state
        ->2.setter function
    ->new value depends on previous value -> pass a function to the setter funtion which contains previous state value
    ->state variables as array or objects -> spread them before making changes because the state variable will be overriden
    ->in class components state variable is always an object
    ->in functional components using useState it can be any type of variable

useRef -> directly access DOM nodes or store reference to any mutable variables/nodes
        -> does not cause re-renders when the data it stores changes &  also remembers the stored data even after state variables cause rerenders of this component

custom hooks -> start with use because of naming coventions and for linters to understand
                ->write repeating code(logic ) in the custom hooks and export it
                ->and import it in the component and use it
                ->can pass props and state variables to the custom hooks and also we can call other hooks inside the custom hook

so if i use 2 state variables here called state1 and state2 and i send state1to custom hook but if i change only the state2 what happens here -> refer