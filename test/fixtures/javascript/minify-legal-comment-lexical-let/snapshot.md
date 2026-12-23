## tokenizes: tokens

```
comment[0,5|2,5|0,2]// name[6,9] name[10,11] =[12,13] name[14,21] .[21,22] name[22,25] ([25,26] string[26,29|27,28]="a" )[29,30] ;[30,31] comment[32,37|34,37|32,34]// name[38,41] name[42,43] =[44,45] name[46,53] .[53,54] name[54,57] ([57,58] string[58,61|59,60]="b" )[61,62] ;[62,63] comment[64,69|66,69|64,66]// name[70,73] name[74,75] =[76,77] name[78,85] .[85,86] name[86,89] ([89,90] string[90,93|91,92]="c" )[93,94] ;[94,95] name[96,103] .[103,104] name[104,107] ([107,108] name[108,109] ,[109,110] name[111,112] ,[112,113] name[114,115] )[115,116] ;[116,117] end=118
```

## parses: tree

```
Program[0,118] sourceType="module"
  body[0]: VariableDeclaration[6,31] kind="let"
    declarations: VariableDeclarator[10,30]
      id: Identifier[10,11] name="a"
      init: CallExpression[14,30]
        callee: MemberExpression[14,25]
          object: Identifier[14,21] name="console"
          property: Identifier[22,25] name="log"
        arguments: Literal[26,29] value="a" raw="\"a\""
  body[1]: VariableDeclaration[38,63] kind="let"
    declarations: VariableDeclarator[42,62]
      id: Identifier[42,43] name="b"
      init: CallExpression[46,62]
        callee: MemberExpression[46,57]
          object: Identifier[46,53] name="console"
          property: Identifier[54,57] name="log"
        arguments: Literal[58,61] value="b" raw="\"b\""
  body[2]: VariableDeclaration[70,95] kind="let"
    declarations: VariableDeclarator[74,94]
      id: Identifier[74,75] name="c"
      init: CallExpression[78,94]
        callee: MemberExpression[78,89]
          object: Identifier[78,85] name="console"
          property: Identifier[86,89] name="log"
        arguments: Literal[90,93] value="c" raw="\"c\""
  body[3]: ExpressionStatement[96,117]
    expression: CallExpression[96,116]
      callee: MemberExpression[96,107]
        object: Identifier[96,103] name="console"
        property: Identifier[104,107] name="log"
      arguments[0]: Identifier[108,109] name="a"
      arguments[1]: Identifier[111,112] name="b"
      arguments[2]: Identifier[114,115] name="c"
```

## prints {"mode":"beautify"}: code

```
let a = console.log("a");
let b = console.log("b");
let c = console.log("c");
console.log(a, b, c);
```

## prints {"mode":"minify"}: code

```
let a=console.log("a");let b=console.log("b");let c=console.log("c");console.log(a,b,c);
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":false}: code

```
//! A
let a=console.log("a");
//! B
let b=console.log("b");
//! C
let c=console.log("c");console.log(a,b,c);
```

## prints {"mode":"copy"}: code

```
//! A
let a = console.log("a");
//! B
let b = console.log("b");
//! C
let c = console.log("c");
console.log(a, b, c);

```

## prints {"mode":"minify","compress":{"directives":false},"mangle":false,"module":false}: code

```
//! A
let a=console.log("a");
//! B
let b=console.log("b");
//! C
let c=console.log("c");console.log(a,b,c);
```

## prints {"mode":"minify","compress":{"directives":false},"mangle":true,"module":false}: code

```
//! A
let a=console.log("a");
//! B
let b=console.log("b");
//! C
let c=console.log("c");console.log(a,b,c);
```

## prints {"mode":"minify","compress":{"join_vars":false},"mangle":false,"module":false}: code

```
//! A
let a=console.log("a");
//! B
let b=console.log("b");
//! C
let c=console.log("c");console.log(a,b,c);
```

## prints {"mode":"minify","compress":{"join_vars":false},"mangle":true,"module":false}: code

```
//! A
let a=console.log("a");
//! B
let b=console.log("b");
//! C
let c=console.log("c");console.log(a,b,c);
```

## prints {"mode":"minify","compress":false,"mangle":false,"module":false}: code

```
//! A
let a=console.log("a");
//! B
let b=console.log("b");
//! C
let c=console.log("c");console.log(a,b,c);
```

## prints {"mode":"minify","compress":false,"mangle":true,"module":false}: code

```
//! A
let a=console.log("a");
//! B
let b=console.log("b");
//! C
let c=console.log("c");console.log(a,b,c);
```
