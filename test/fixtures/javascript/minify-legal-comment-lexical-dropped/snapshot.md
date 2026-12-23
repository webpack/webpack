## tokenizes: tokens

```
comment[0,5|2,5|0,2]// const[6,11] name[12,13] =[14,15] name[16,22] ([22,23] )[23,24] ;[24,25] comment[26,31|28,31|26,28]// const[32,37] name[38,39] =[40,41] num[42,43] ;[43,44] name[45,52] ([52,53] name[53,54] )[54,55] ;[55,56] end=57
```

## parses: tree

```
Program[0,57] sourceType="module"
  body[0]: VariableDeclaration[6,25] kind="const"
    declarations: VariableDeclarator[12,24]
      id: Identifier[12,13] name="a"
      init: CallExpression[16,24]
        callee: Identifier[16,22] name="source"
  body[1]: VariableDeclaration[32,44] kind="const"
    declarations: VariableDeclarator[38,43]
      id: Identifier[38,39] name="b"
      init: Literal[42,43] value=0 raw="0"
  body[2]: ExpressionStatement[45,56]
    expression: CallExpression[45,55]
      callee: Identifier[45,52] name="consume"
      arguments: Identifier[53,54] name="a"
```

## prints {"mode":"beautify"}: code

```
const a = source();
const b = 0;
consume(a);
```

## prints {"mode":"minify"}: code

```
const a=source();const b=0;consume(a);
```

## prints {"mode":"minify","compress":{"defaults":false,"unused":true,"toplevel":true,"join_vars":true},"mangle":false,"module":false}: code

```
//! A
let a=source();
//! B
consume(a);
```

## prints {"mode":"copy"}: code

```
//! A
const a = source();
//! B
const b = 0;
consume(a);

```
