## tokenizes: tokens

```
var[0,3] name[4,5] =[5,6] num[6,7] ;[7,8] name[8,15] .[15,16] name[16,19] ([19,20] name[20,26] ([26,27] +/-[27,28] name[28,29] )[29,30] ,[30,31] name[31,37] ([37,38] ++/--[38,40] name[40,41] )[41,42] ,[42,43] name[43,49] ([49,50] +/-[50,51] name[51,52] )[52,53] ,[53,54] name[54,60] ([60,61] !/~[61,62] name[62,63] )[63,64] ,[64,65] name[65,66] )[66,67] end=68
```

## parses: tree

```
Program[0,68] sourceType="module"
  body[0]: VariableDeclaration[0,8] kind="var"
    declarations: VariableDeclarator[4,7]
      id: Identifier[4,5] name="x"
      init: Literal[6,7] value=2 raw="2"
  body[1]: ExpressionStatement[8,67]
    expression: CallExpression[8,67]
      callee: MemberExpression[8,19]
        object: Identifier[8,15] name="console"
        property: Identifier[16,19] name="log"
      arguments[0]: CallExpression[20,30]
        callee: Identifier[20,26] name="Number"
        arguments: UnaryExpression[27,29] prefix operator="+"
          argument: Identifier[28,29] name="x"
      arguments[1]: CallExpression[31,42]
        callee: Identifier[31,37] name="Number"
        arguments: UpdateExpression[38,41] prefix operator="++"
          argument: Identifier[40,41] name="x"
      arguments[2]: CallExpression[43,53]
        callee: Identifier[43,49] name="Number"
        arguments: UnaryExpression[50,52] prefix operator="-"
          argument: Identifier[51,52] name="x"
      arguments[3]: CallExpression[54,64]
        callee: Identifier[54,60] name="Number"
        arguments: UnaryExpression[61,63] prefix operator="!"
          argument: Identifier[62,63] name="x"
      arguments[4]: Identifier[65,66] name="x"
```

## prints {"mode":"beautify"}: code

```
var x = 2;
console.log(Number(+x), Number(++x), Number(-x), Number(!x), x);
```

## prints {"mode":"minify"}: code

```
var x=2;console.log(Number(+x),Number(++x),Number(-x),Number(!x),x);
```

## prints {"compress":{"defaults":false,"unsafe":true,"unsafe_math":true},"mangle":false,"module":false,"ecma":2020,"mode":"minify"}: code

```
var x=2;console.log(Number(+x),Number(++x),Number(-x),Number(!x),x);
```

## prints {"mode":"copy"}: code

```
var x=2;console.log(Number(+x),Number(++x),Number(-x),Number(!x),x)

```
