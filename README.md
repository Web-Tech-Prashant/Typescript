# Typescript

===================================
Learning Typescript by example
==================================

## Typescript = JS + A type system(TS type system)

The TS Type System = 1. Helps us catch errors during development 2. Uses 'type annotations' to analyse our code 3. Only active during development 4. Doesn't provide any performance optimization

## Architecture

Typescript Code(JS with type annotations) -> TS Compiler -> Plain Old JS -> Browser executes plain JS, has no idea we wrote typescript

## IMP Summary

1. Writing TS is the same as writing JS with some extra documentation.
2. TS has no effect on how our code gets executed by the browser or Node.
3. It is best to think of TS as being like friend sitting behind you while you are coding

---

## To run a TypeScript project, follow these general steps:

1. Initialize the Project (if starting fresh):
   Create a new directory for your project: mkdir my-ts-project
   Navigate into the directory: cd my-ts-project
   Initialize a Node.js project: npm init -y (or yarn init -y if using Yarn)

2. Install TypeScript:
   npm install --save-dev typescript (or yarn add --dev typescript)

3. Initialize TypeScript Configuration:
   Generate a tsconfig.json file: npx tsc --init
   This file configures the TypeScript compiler.
   You may need to adjust settings like outDir (output directory for compiled JavaScript) and rootDir (root directory for TypeScript source files) based on your project structure.

4. Write TypeScript Code:
   Create your TypeScript files (e.g., src/index.ts).

5. Compile TypeScript to JavaScript:
   Manual Compilation: Run the TypeScript compiler: npx tsc <filename.ts>
   This will compile your TypeScript files into JavaScript files in the specified outDir.

   Watch Mode (for development): Run the compiler in watch mode to automatically recompile on file changes: npx tsc --watch

## Type:

string
number
boolean
Date
object

---

## Data Types:

1. Primitive Types:

number string
null undefined
BigInt boolean
void symbol

2. Object Types:

functions arrays
classes objects

---

Type Annotations(we developer tell TS the type) + Type Inference(TS guesses the type)
Variables
functions
Objects
