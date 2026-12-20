## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] name[10,11] )[11,12] {[12,13] return[13,19] name[20,21] .[21,22] name[22,23] }[23,24] )[24,25] ([25,26] {[26,27] name[27,28] :[28,29] num[29,30] }[30,31] )[31,32] ?[32,33] name[33,34] ([34,35] )[35,36] :[36,37] name[37,38] ([38,39] )[39,40] ;[40,41] end=41
```

## parses: tree

```
Program[0,41] sourceType="module"
  body: ExpressionStatement[0,41]
    expression: ConditionalExpression[0,40]
      test: CallExpression[0,32]
        callee: FunctionExpression[1,24]
          params: Identifier[10,11] name="d"
          body: BlockStatement[12,24]
            body: ReturnStatement[13,23]
              argument: MemberExpression[20,23]
                object: Identifier[20,21] name="d"
                property: Identifier[22,23] name="b"
        arguments: ObjectExpression[26,31]
          properties: Property[27,30] kind="init"
            key: Identifier[27,28] name="a"
            value: Literal[29,30] value=1 raw="1"
      consequent: CallExpression[33,36]
        callee: Identifier[33,34] name="x"
      alternate: CallExpression[37,40]
        callee: Identifier[37,38] name="y"
```

## prints {"mode":"beautify"}: code

```
(
  function (d) {
    return d.b;
  }
)({ a: 1 }) ? x() : y();
```

## prints {"mode":"minify"}: code

```
(function(d){return d.b})({a:1})?x():y();
```

## prints {"mode":"copy"}: code

```
(function(d){return d.b})({a:1})?x():y();
```
