## tokenizes: tokens

```
name[0,1] ([1,2] ([2,3] )[3,4] =>[5,7] {[8,9] }[9,10] ,[10,11] name[12,20] .[20,21] name[21,79] )[79,80] end=81
```

## parses: tree

```
Program[0,81] sourceType="module"
  body: ExpressionStatement[0,80]
    expression: CallExpression[0,80]
      callee: Identifier[0,1] name="f"
      arguments[0]: ArrowFunctionExpression[2,10]
        body: BlockStatement[8,10]
      arguments[1]: MemberExpression[12,79]
        object: Identifier[12,20] name="scroller"
        property: Identifier[21,79] name="qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq"
```

## prints {"mode":"beautify"}: code

```
f(
  () => {},
  scroller.qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq
);
```

## prints {"mode":"minify"}: code

```
f(()=>{},scroller.qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq);
```

## prints {"mode":"copy"}: code

```
f(() => {}, scroller.qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq)

```
