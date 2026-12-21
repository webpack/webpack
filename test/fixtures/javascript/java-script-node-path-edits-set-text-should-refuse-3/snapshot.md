## tokenizes: tokens

```
name[0,1] +/-[1,2] name[2,3] ;[3,4] end=4
```

## parses: tree

```
Program[0,4] sourceType="module"
  body: ExpressionStatement[0,4]
    expression: BinaryExpression[0,3] operator="+"
      left: Identifier[0,1] name="a"
      right: Identifier[2,3] name="b"
```

## prints {"mode":"beautify"}: code

```
a + b;
```

## prints {"mode":"minify"}: code

```
a+b;
```

## prints {"mode":"copy"}: code

```
a+b;
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["BinaryExpression"],"exit":false,"at":[{"type":"BinaryExpression","do":"setText","args":[{"Part":"operator"},"&&"]}]}}: code

```
a+b;
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["BinaryExpression"],"exit":false,"at":[{"type":"BinaryExpression","do":"setText","args":[{"Part":"operator"},"&&"]}]}}: visits

```
BinaryExpression[0,3] !setText: javascript syntax: a BinaryExpression's operator cannot be "&&": it is no such operator
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["BinaryExpression"],"exit":false,"at":[{"type":"BinaryExpression","do":"setText","args":[{"Part":"operator"},1]}]}}: code

```
a+b;
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["BinaryExpression"],"exit":false,"at":[{"type":"BinaryExpression","do":"setText","args":[{"Part":"operator"},1]}]}}: visits

```
BinaryExpression[0,3] !setText: javascript syntax: a operator is text
```
