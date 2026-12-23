## tokenizes: tokens

```
comment[0,5|2,5|0,2]// const[6,11] name[12,13] =[14,15] ([16,17] comment[17,29|19,27|17,19]/* name[30,37] .[37,38] name[38,41] ([41,42] string[42,45|43,44]="a" )[45,46] ,[46,47] num[48,49] )[49,50] ;[50,51] comment[52,57|54,57|52,54]// const[58,63] name[64,65] =[66,67] name[68,69] +/-[70,71] num[72,73] ;[73,74] comment[75,84|77,84|75,77]// name[85,92] .[92,93] name[93,96] ([96,97] name[97,98] ,[98,99] name[100,101] )[101,102] ;[102,103] end=104
```

## parses: tree

```
Program[0,104] sourceType="module"
  body[0]: VariableDeclaration[6,51] kind="const"
    declarations: VariableDeclarator[12,50]
      id: Identifier[12,13] name="a"
      init: SequenceExpression[30,49]
        expressions[0]: CallExpression[30,46]
          callee: MemberExpression[30,41]
            object: Identifier[30,37] name="console"
            property: Identifier[38,41] name="log"
          arguments: Literal[42,45] value="a" raw="\"a\""
        expressions[1]: Literal[48,49] value=2 raw="2"
  body[1]: VariableDeclaration[58,74] kind="const"
    declarations: VariableDeclarator[64,73]
      id: Identifier[64,65] name="b"
      init: BinaryExpression[68,73] operator="+"
        left: Identifier[68,69] name="a"
        right: Literal[72,73] value=3 raw="3"
  body[2]: ExpressionStatement[85,103]
    expression: CallExpression[85,102]
      callee: MemberExpression[85,96]
        object: Identifier[85,92] name="console"
        property: Identifier[93,96] name="log"
      arguments[0]: Identifier[97,98] name="a"
      arguments[1]: Identifier[100,101] name="b"
```

## prints {"mode":"beautify"}: code

```
const a = (console.log("a"), 2);
const b = a + 3;
console.log(a, b);
```

## prints {"mode":"minify"}: code

```
const a=(console.log("a"),2);const b=a+3;console.log(a,b);
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":false}: code

```
//! A
const a=(/*! INNER */console.log("a"),2);
//! B
const b=5;//! AFTER
console.log(2,5);
```

## prints {"mode":"copy"}: code

```
//! A
const a = (/*! INNER */ console.log("a"), 2);
//! B
const b = a + 3; //! AFTER
console.log(a, b);

```

## prints {"mode":"minify","compress":{"directives":false},"mangle":false,"module":false}: code

```
//! A
const a=(/*! INNER */console.log("a"),2);
//! B
const b=5;//! AFTER
console.log(2,5);
```

## prints {"mode":"minify","compress":{"directives":false},"mangle":true,"module":false}: code

```
//! A
const a=(/*! INNER */console.log("a"),2);
//! B
const b=5;//! AFTER
console.log(2,5);
```

## prints {"mode":"minify","compress":{"join_vars":false},"mangle":false,"module":false}: code

```
//! A
const a=(/*! INNER */console.log("a"),2);
//! B
const b=5;//! AFTER
console.log(2,5);
```

## prints {"mode":"minify","compress":{"join_vars":false},"mangle":true,"module":false}: code

```
//! A
const a=(/*! INNER */console.log("a"),2);
//! B
const b=5;//! AFTER
console.log(2,5);
```

## prints {"mode":"minify","compress":false,"mangle":false,"module":false}: code

```
//! A
const a=(/*! INNER */console.log("a"),2);
//! B
const b=a+3;//! AFTER
console.log(a,b);
```

## prints {"mode":"minify","compress":false,"mangle":true,"module":false}: code

```
//! A
const a=(/*! INNER */console.log("a"),2);
//! B
const b=a+3;//! AFTER
console.log(a,b);
```
