// ============================================
// TYPESCRIPT CONVERSION - FUNCTIONAL COMPONENT
// ============================================

// Step 1: Import React with proper TypeScript support
// No changes needed here - React import works the same in TypeScript
import React from 'react';

// Step 2: Define an interface for the component props
// This is the KEY difference in TypeScript - we explicitly define the shape of our props
// Interface defines that this component expects a 'name' property of type 'string'
interface GreetingProps {
  name: string; // The 'name' prop must be a string
}

// Step 3: Define the functional component with TypeScript typing
// Option 1: Using React.FC (Function Component) type
// React.FC automatically includes 'children' prop and provides better type inference
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  // The destructured 'name' parameter is now typed as 'string' automatically
  // TypeScript will show an error if we try to pass anything other than a string
  return <div style={{ padding: '10px', fontSize: '18px' }}>Hello, {name}!</div>;
};

// Alternative Option 2: Explicit function typing (more modern approach)
// This is preferred in newer React + TypeScript projects
// const Greeting = ({ name }: GreetingProps): React.ReactElement => {
//   return <div>Hello, {name}!</div>;
// };

// Step 4: Export the component
// No changes needed - export works the same way
export default Greeting;

// ============================================
// SUMMARY OF CHANGES FROM JAVASCRIPT:
// ============================================
// 1. File extension changed from .jsx to .tsx
// 2. Added GreetingProps interface to define prop types
// 3. Added type annotation to the component: React.FC<GreetingProps>
// 4. TypeScript now provides:
//    - Autocomplete for props
//    - Compile-time error checking
//    - Better IDE support
//    - Documentation through types
// ============================================

