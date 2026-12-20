## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] ([12,13] name[13,14] ([14,15] )[15,16] &&[17,19] true[20,24] )[24,25] ||[26,28] name[29,30] ([30,31] )[31,32] )[32,33] ;[33,34] name[35,42] .[42,43] name[43,46] ([46,47] ([47,48] name[48,49] ([49,50] )[50,51] &&[52,54] true[55,59] )[59,60] ||[61,63] name[64,65] ([65,66] )[66,67] )[67,68] ;[68,69] end=70
```

## parses: tree

```
Program[0,70] sourceType="module"
  body[0]: ExpressionStatement[0,34]
    expression: CallExpression[0,33]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments: LogicalExpression[12,32] operator="||"
        left: LogicalExpression[13,24] operator="&&"
          left: CallExpression[13,16]
            callee: Identifier[13,14] name="x"
          right: Literal[20,24] value=true raw="true"
        right: CallExpression[29,32]
          callee: Identifier[29,30] name="y"
  body[1]: ExpressionStatement[35,69]
    expression: CallExpression[35,68]
      callee: MemberExpression[35,46]
        object: Identifier[35,42] name="console"
        property: Identifier[43,46] name="log"
      arguments: LogicalExpression[47,67] operator="||"
        left: LogicalExpression[48,59] operator="&&"
          left: CallExpression[48,51]
            callee: Identifier[48,49] name="y"
          right: Literal[55,59] value=true raw="true"
        right: CallExpression[64,67]
          callee: Identifier[64,65] name="x"
```

## prints {"mode":"beautify"}: code

```
console.log(x() && true || y());
console.log(y() && true || x());
```

## prints {"mode":"minify"}: code

```
console.log(x()&&true||y());console.log(y()&&true||x());
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":false,"ecma":2020}: code

```
console.log(x()&&!0||y());console.log(y()&&!0||x());
```

## prints {"mode":"copy"}: code

```
console.log((x() && true) || y());
console.log((y() && true) || x());

```
