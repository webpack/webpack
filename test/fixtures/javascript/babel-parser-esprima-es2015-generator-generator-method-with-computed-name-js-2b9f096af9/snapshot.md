## tokenizes: tokens

```
([0,1] function[1,9] *[9,10] ([10,11] )[11,12] {[13,14] return[19,25] {[26,27] *[28,29] [[29,30] name[30,35] name[36,40] ][40,41] ([41,42] )[42,43] {[44,45] }[45,46] }[47,48] }[49,50] )[50,51] end=52
```

## parses: tree

```
Program[0,52] sourceType="module"
  body: ExpressionStatement[0,51]
    expression: FunctionExpression[1,50] generator
      body: BlockStatement[13,50]
        body: ReturnStatement[19,48]
          argument: ObjectExpression[26,48]
            properties: Property[28,46] computed method kind="init"
              key: YieldExpression[30,40]
                argument: Identifier[36,40] name="iter"
              value: FunctionExpression[41,46] generator
                body: BlockStatement[44,46]
```

## prints {"mode":"beautify"}: code

```
(
  function* () {
    return { * [yield iter]() {} };
  }
);
```

## prints {"mode":"minify"}: code

```
(function*(){return{*[yield iter](){}}});
```

## prints {"mode":"copy"}: code

```
(function*() {
    return { *[yield iter]() {} }
})

```
