## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] }[12,13] ||[13,15] name[15,16] )[16,17] .[17,18] name[18,22] ([22,23] )[23,24] ;[24,25] ([25,26] num[26,27] &&[27,29] {[29,30] }[30,31] )[31,32] .[32,33] name[33,34] ([34,35] )[35,36] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body[0]: ExpressionStatement[0,25]
    expression: CallExpression[0,24]
      callee: MemberExpression[0,22]
        object: LogicalExpression[1,16] operator="||"
          left: FunctionExpression[1,13]
            body: BlockStatement[11,13]
          right: Identifier[15,16] name="x"
        property: Identifier[18,22] name="call"
  body[1]: ExpressionStatement[25,36]
    expression: CallExpression[25,36]
      callee: MemberExpression[25,34]
        object: LogicalExpression[26,31] operator="&&"
          left: Literal[26,27] value=1 raw="1"
          right: ObjectExpression[29,31]
        property: Identifier[33,34] name="y"
```

## prints {"mode":"beautify"}: code

```
(function () {} || x).call();
(1 && {}).y();
```

## prints {"mode":"minify"}: code

```
(function(){}||x).call();(1&&{}).y();
```

## prints {"mode":"minify","compress":{}}: code

```
(function(){}).call();({}).y();
```

## prints {"mode":"copy"}: code

```
(function(){}||x).call();(1&&{}).y()
```
