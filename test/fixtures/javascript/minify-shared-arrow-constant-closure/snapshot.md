## tokenizes: tokens

```
const[0,5] name[6,10] =[11,12] name[13,18] =>[19,21] ([22,23] )[23,24] =>[25,27] name[28,33] ;[33,34] name[35,42] .[42,43] name[43,46] ([46,47] name[47,51] ([51,52] num[52,53] )[53,54] ([54,55] )[55,56] ,[56,57] name[58,62] ([62,63] num[63,64] )[64,65] ([65,66] )[66,67] ,[67,68] name[69,73] ([73,74] num[74,75] )[75,76] ==/!=/===/!==[77,80] name[81,85] ([85,86] num[86,87] )[87,88] )[88,89] ;[89,90] end=91
```

## parses: tree

```
Program[0,91] sourceType="module"
  body[0]: VariableDeclaration[0,34] kind="const"
    declarations: VariableDeclarator[6,33]
      id: Identifier[6,10] name="make"
      init: ArrowFunctionExpression[13,33] expression
        params: Identifier[13,18] name="value"
        body: ArrowFunctionExpression[22,33] expression
          body: Identifier[28,33] name="value"
  body[1]: ExpressionStatement[35,90]
    expression: CallExpression[35,89]
      callee: MemberExpression[35,46]
        object: Identifier[35,42] name="console"
        property: Identifier[43,46] name="log"
      arguments[0]: CallExpression[47,56]
        callee: CallExpression[47,54]
          callee: Identifier[47,51] name="make"
          arguments: Literal[52,53] value=4 raw="4"
      arguments[1]: CallExpression[58,67]
        callee: CallExpression[58,65]
          callee: Identifier[58,62] name="make"
          arguments: Literal[63,64] value=4 raw="4"
      arguments[2]: BinaryExpression[69,88] operator="==="
        left: CallExpression[69,76]
          callee: Identifier[69,73] name="make"
          arguments: Literal[74,75] value=4 raw="4"
        right: CallExpression[81,88]
          callee: Identifier[81,85] name="make"
          arguments: Literal[86,87] value=4 raw="4"
```

## prints {"mode":"beautify"}: code

```
const make = (value) => () => value;
console.log(make(4)(), make(4)(), make(4) === make(4));
```

## prints {"mode":"minify"}: code

```
const make=value=>()=>value;console.log(make(4)(),make(4)(),make(4)===make(4));
```

## prints {"mode":"minify","compress":{"toplevel":true}}: code

```
let make=e=>()=>e;console.log(make(4)(),make(4)(),make(4)==make(4));
```

## prints {"mode":"copy"}: code

```
const make = value => () => value;
console.log(make(4)(), make(4)(), make(4) === make(4));

```
