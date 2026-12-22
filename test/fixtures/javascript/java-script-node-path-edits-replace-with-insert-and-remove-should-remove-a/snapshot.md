## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] num[12,13] )[13,14] ;[14,15] name[15,16] ([16,17] )[17,18] ;[18,19] end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body[0]: ExpressionStatement[0,15]
    expression: CallExpression[0,14]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments: Literal[12,13] value=1 raw="1"
  body[1]: ExpressionStatement[15,19]
    expression: CallExpression[15,18]
      callee: Identifier[15,16] name="a"
```

## prints {"mode":"beautify"}: code

```
console.log(1);
a();
```

## prints {"mode":"minify"}: code

```
console.log(1);a();
```

## prints {"mode":"copy"}: code

```
console.log(1);a();
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Identifier"],"exit":false,"at":[{"type":"Identifier","name":"console","do":"remove","args":[{"node":"ancestor:2"}]}]}}: code

```
a();
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Identifier"],"exit":false,"at":[{"type":"Identifier","name":"console","do":"remove","args":[{"node":"ancestor:2"}]}]}}: visits

```
Identifier[0,7] !remove
Identifier[15,16]
```
