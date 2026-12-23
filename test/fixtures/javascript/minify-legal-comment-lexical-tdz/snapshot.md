## tokenizes: tokens

```
comment[0,9|2,9|0,2]// const[10,15] name[16,21] =[22,23] name[24,30] ;[30,31] comment[32,42|34,42|32,34]// const[43,48] name[49,55] =[56,57] name[58,65] .[65,66] name[66,69] ([69,70] string[70,83|71,82]="unreachable" )[83,84] ;[84,85] name[86,93] .[93,94] name[94,97] ([97,98] name[98,103] ,[103,104] name[105,111] )[111,112] ;[112,113] end=114
```

## parses: tree

```
Program[0,114] sourceType="module"
  body[0]: VariableDeclaration[10,31] kind="const"
    declarations: VariableDeclarator[16,30]
      id: Identifier[16,21] name="first"
      init: Identifier[24,30] name="second"
  body[1]: VariableDeclaration[43,85] kind="const"
    declarations: VariableDeclarator[49,84]
      id: Identifier[49,55] name="second"
      init: CallExpression[58,84]
        callee: MemberExpression[58,69]
          object: Identifier[58,65] name="console"
          property: Identifier[66,69] name="log"
        arguments: Literal[70,83] value="unreachable" raw="\"unreachable\""
  body[2]: ExpressionStatement[86,113]
    expression: CallExpression[86,112]
      callee: MemberExpression[86,97]
        object: Identifier[86,93] name="console"
        property: Identifier[94,97] name="log"
      arguments[0]: Identifier[98,103] name="first"
      arguments[1]: Identifier[105,111] name="second"
```

## prints {"mode":"beautify"}: code

```
const first = second;
const second = console.log("unreachable");
console.log(first, second);
```

## prints {"mode":"minify"}: code

```
const first=second;const second=console.log("unreachable");console.log(first,second);
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":false}: code

```
//! FIRST
const first=second,
//! SECOND
second=console.log("unreachable");console.log(first,second);
```

## prints {"mode":"copy"}: code

```
//! FIRST
const first = second;
//! SECOND
const second = console.log("unreachable");
console.log(first, second);

```

## prints {"mode":"minify","compress":{"directives":false},"mangle":false,"module":false}: code

```
//! FIRST
const first=second,
//! SECOND
second=console.log("unreachable");console.log(first,second);
```

## prints {"mode":"minify","compress":{"directives":false},"mangle":true,"module":false}: code

```
//! FIRST
const first=second,
//! SECOND
second=console.log("unreachable");console.log(first,second);
```

## prints {"mode":"minify","compress":{"join_vars":false},"mangle":false,"module":false}: code

```
//! FIRST
const first=second;
//! SECOND
const second=console.log("unreachable");console.log(first,second);
```

## prints {"mode":"minify","compress":{"join_vars":false},"mangle":true,"module":false}: code

```
//! FIRST
const first=second;
//! SECOND
const second=console.log("unreachable");console.log(first,second);
```

## prints {"mode":"minify","compress":false,"mangle":false,"module":false}: code

```
//! FIRST
const first=second;
//! SECOND
const second=console.log("unreachable");console.log(first,second);
```

## prints {"mode":"minify","compress":false,"mangle":true,"module":false}: code

```
//! FIRST
const first=second;
//! SECOND
const second=console.log("unreachable");console.log(first,second);
```
