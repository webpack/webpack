## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] ([12,13] num[13,18]=null )[18,19] .[19,20] name[20,31] ([31,32] num[32,33] )[33,34] ,[34,35] num[36,41]=null *[42,43] num[44,45] ,[45,46] typeof[47,53] num[54,59]=null ,[59,60] num[61,66]=null </>/<=/>=[67,68] num[69,70] )[70,71] ;[71,72] end=73
```

## parses: tree

```
Program[0,73] sourceType="module"
  body: ExpressionStatement[0,72]
    expression: CallExpression[0,71]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments[0]: CallExpression[12,34]
        callee: MemberExpression[12,31]
          object: Literal[13,18] value=null raw="2e308"
          property: Identifier[20,31] name="toPrecision"
        arguments: Literal[32,33] value=3 raw="3"
      arguments[1]: BinaryExpression[36,45] operator="*"
        left: Literal[36,41] value=null raw="2e308"
        right: Literal[44,45] value=0 raw="0"
      arguments[2]: UnaryExpression[47,59] prefix operator="typeof"
        argument: Literal[54,59] value=null raw="2e308"
      arguments[3]: BinaryExpression[61,70] operator=">"
        left: Literal[61,66] value=null raw="2e308"
        right: Literal[69,70] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
console.log((1 / 0).toPrecision(3), 1 / 0 * 0, typeof (1 / 0), 1 / 0 > 1);
```

## prints {"mode":"minify"}: code

```
console.log((1/0).toPrecision(3),1/0*0,typeof(1/0),1/0>1);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
console.log("Infinity",NaN,"number",!0);
```

## prints {"mode":"copy"}: code

```
console.log((2e308).toPrecision(3), 2e308 * 0, typeof 2e308, 2e308 > 1);

```
