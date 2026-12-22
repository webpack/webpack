## tokenizes: tokens

```
([0,1] {[1,2] name[2,3] ([3,4] )[4,5] {[5,6] }[6,7] }[7,8] )[8,9] ;[9,10] end=10
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: ExpressionStatement[0,10]
    expression: ObjectExpression[1,8]
      properties: Property[2,7] method kind="init"
        key: Identifier[2,3] name="a"
        value: FunctionExpression[3,7]
          body: BlockStatement[5,7]
```

## prints {"mode":"beautify"}: code

```
({ a() {} });
```

## prints {"mode":"minify"}: code

```
({a(){}});
```

## prints {"mode":"copy"}: code

```
({a(){}});
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Property"],"exit":false,"at":[{"type":"Property","do":"setText","args":[{"Part":"kind"},"get"]}]}}: code

```
({a(){}});
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Property"],"exit":false,"at":[{"type":"Property","do":"setText","args":[{"Part":"kind"},"get"]}]}}: visits

```
Property[2,7] !setText: javascript syntax: a Property's kind cannot be "get": it is a method or shorthand
```
