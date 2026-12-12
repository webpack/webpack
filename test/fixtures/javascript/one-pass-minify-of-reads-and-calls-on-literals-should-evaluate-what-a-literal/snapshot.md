## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] string[12,22|13,21]="Infinity" ,[22,23] name[23,26] ,[26,27] string[27,35|28,34]="number" ,[35,36] !/~[36,37] num[37,38] )[38,39] ;[39,40] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body: ExpressionStatement[0,40]
    expression: CallExpression[0,39]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments[0]: Literal[12,22] value="Infinity" raw="\"Infinity\""
      arguments[1]: Identifier[23,26] name="NaN"
      arguments[2]: Literal[27,35] value="number" raw="\"number\""
      arguments[3]: UnaryExpression[36,38] prefix operator="!"
        argument: Literal[37,38] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
console.log("Infinity", NaN, "number", !0);
```

## prints {"mode":"minify"}: code

```
console.log("Infinity",NaN,"number",!0);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
console.log("Infinity",NaN,"number",!0);
```

## prints {"mode":"copy"}: code

```
console.log("Infinity",NaN,"number",!0);
```
