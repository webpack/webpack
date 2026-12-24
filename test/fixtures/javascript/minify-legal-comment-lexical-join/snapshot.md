## tokenizes: tokens

```
comment[0,5|2,5|0,2]// const[6,11] name[12,13] =[14,15] string[16,19|17,18]="x" ;[19,20] comment[21,26|23,26|21,23]// const[27,32] name[33,34] =[35,36] string[37,40|38,39]="y" ;[40,41] name[42,43] ([43,44] name[44,45] ,[45,46] name[47,48] )[48,49] ;[49,50] end=51
```

## parses: tree

```
Program[0,51] sourceType="module"
  body[0]: VariableDeclaration[6,20] kind="const"
    declarations: VariableDeclarator[12,19]
      id: Identifier[12,13] name="a"
      init: Literal[16,19] value="x" raw="'x'"
  body[1]: VariableDeclaration[27,41] kind="const"
    declarations: VariableDeclarator[33,40]
      id: Identifier[33,34] name="b"
      init: Literal[37,40] value="y" raw="'y'"
  body[2]: ExpressionStatement[42,50]
    expression: CallExpression[42,49]
      callee: Identifier[42,43] name="f"
      arguments[0]: Identifier[44,45] name="a"
      arguments[1]: Identifier[47,48] name="b"
```

## prints {"mode":"beautify"}: code

```
const a = "x";
const b = "y";
f(a, b);
```

## prints {"mode":"minify"}: code

```
const a="x";const b="y";f(a,b);
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":true,"module":false,"ecma":2020}: code

```
//! A
const a=`x`,
//! B
b=`y`;f(a,b);
```

## prints {"mode":"copy"}: code

```
//! A
const a = 'x';
//! B
const b = 'y';
f(a, b);

```

## prints {"mode":"minify","compress":{},"mangle":false,"module":false,"format":{"comments":{"regexp":".","flags":"g"}}}: code

```
//! A
const a="x";const b="y";f(a,b);
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":false,"format":{"comments":"/./g"}}: code

```
//! A
const a="x";const b="y";f(a,b);
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":false,"format":{"comments":{"regexp":".","flags":"y"}}}: code

```
//! A
const a="x";const b="y";f(a,b);
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":false,"format":{"comments":"/./y"}}: code

```
//! A
const a="x";const b="y";f(a,b);
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":false}: code

```
//! A
const a="x",
//! B
b="y";f(a,b);
```
