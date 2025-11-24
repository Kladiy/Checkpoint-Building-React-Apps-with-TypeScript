// ============================================
// TYPESCRIPT CONVERSION - CLASS COMPONENT
// ============================================

// Step 1: Import React and Component with proper TypeScript support
// No changes needed here - imports work the same in TypeScript
import React, { Component } from 'react';

// Step 2: Define an interface for the component state
// This is CRUCIAL in TypeScript - we explicitly define the shape of our state
// Interface defines that state will have a 'count' property of type 'number'
interface CounterState {
  count: number; // The count must be a number
}

// Step 3: Define the class component with TypeScript typing
// Component<PropsType, StateType> - we pass two generic type parameters:
// - First parameter: Props type (empty {} since this component has no props)
// - Second parameter: State type (CounterState interface we defined above)
class Counter extends Component<{}, CounterState> {
  
  // Step 4: Initialize state with proper typing
  // TypeScript will verify that this matches the CounterState interface
  // If we tried to add a property not in CounterState, we'd get an error
  state: CounterState = {
    count: 0 // Must be a number, as defined in CounterState
  };

  // Step 5: Define the increment method with proper typing
  // The arrow function syntax ensures 'this' is bound correctly
  // TypeScript infers the return type as 'void' (returns nothing)
  increment = (): void => {
    // setState is now type-safe - TypeScript checks that we're updating valid state properties
    // If we tried to set a property that doesn't exist in CounterState, we'd get an error
    this.setState({ count: this.state.count + 1 });
  };

  // Step 6: Define the render method
  // TypeScript knows render() must return React.ReactElement (or null)
  render(): React.ReactElement {
    return (
      <div style={{ padding: '20px' }}>
        {/* TypeScript ensures this.state.count is a number */}
        <p style={{ fontSize: '18px', marginBottom: '10px' }}>Count: {this.state.count}</p>
        
        {/* TypeScript verifies onClick receives a function */}
        {/* The increment method is properly typed as () => void */}
        <button 
          onClick={this.increment}
          style={{
            backgroundColor: '#61dafb',
            color: 'white',
            border: 'none',
            padding: '10px 20px',
            fontSize: '16px',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          Increment
        </button>
      </div>
    );
  }
}

// Step 7: Export the component
// No changes needed - export works the same way
export default Counter;

// ============================================
// SUMMARY OF CHANGES FROM JAVASCRIPT:
// ============================================
// 1. File extension changed from .jsx to .tsx
// 2. Added CounterState interface to define state shape
// 3. Added generic type parameters to Component: Component<{}, CounterState>
//    - First {} means no props
//    - Second CounterState defines the state type
// 4. Added explicit type annotation to state: state: CounterState
// 5. Added return type to increment method: (): void
// 6. Added return type to render method: (): React.ReactElement
// 7. TypeScript now provides:
//    - Type safety for state updates
//    - Autocomplete for state properties
//    - Compile-time error checking
//    - Prevention of typos in state property names
//    - Better refactoring support
// ============================================

// ============================================
// ADDITIONAL NOTES:
// ============================================
// If this component had props, we would define them like this:
// interface CounterProps {
//   initialCount?: number; // Optional prop
//   title: string;         // Required prop
// }
// class Counter extends Component<CounterProps, CounterState> { ... }
// ============================================

