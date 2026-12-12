## tokenizes: tokens

```
name[0,1] ([1,2] name[2,3] ==/!=/===/!==[3,6] name[6,7] ?[7,8] !/~[8,9] num[9,10] :[10,11] num[11,12] ?[12,13] ([13,14] name[14,15] ([15,16] )[16,17] ,[17,18] !/~[18,19] num[19,20] )[20,21] :[21,22] !/~[22,23] num[23,24] )[24,25] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: ExpressionStatement[0,25]
    expression: CallExpression[0,25]
      callee: Identifier[0,1] name="f"
      arguments: ConditionalExpression[2,24]
        test: BinaryExpression[2,7] operator="==="
          left: Identifier[2,3] name="x"
          right: Identifier[6,7] name="y"
        consequent: UnaryExpression[8,10] prefix operator="!"
          argument: Literal[9,10] value=0 raw="0"
        alternate: ConditionalExpression[11,24]
          test: Literal[11,12] value=1 raw="1"
          consequent: SequenceExpression[14,20]
            expressions[0]: CallExpression[14,17]
              callee: Identifier[14,15] name="g"
            expressions[1]: UnaryExpression[18,20] prefix operator="!"
              argument: Literal[19,20] value=0 raw="0"
          alternate: UnaryExpression[22,24] prefix operator="!"
            argument: Literal[23,24] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
f(x === y ? !0 : 1 ? (g(), !0) : !1);
```

## prints {"mode":"minify"}: code

```
f(x===y?!0:1?(g(),!0):!1);
```

## prints {"mode":"minify","compress":{"dead_code":false},"mangle":false}: code

```
f(x===y?!0:1?(g(),!0):!1);
```

## prints {"mode":"copy"}: code

```
f(x===y?!0:1?(g(),!0):!1)
```
