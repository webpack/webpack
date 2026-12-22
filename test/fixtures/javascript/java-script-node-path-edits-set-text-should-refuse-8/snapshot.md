## tokenizes: tokens

```
([0,1] {[1,2] name[2,3] ([3,4] name[4,5] )[5,6] {[6,7] }[7,8] }[8,9] )[9,10] ;[10,11] end=11
```

## parses: tree

```
Program[0,11] sourceType="module"
  body: ExpressionStatement[0,11]
    expression: ObjectExpression[1,9]
      properties: Property[2,8] method kind="init"
        key: Identifier[2,3] name="a"
        value: FunctionExpression[3,8]
          params: Identifier[4,5] name="b"
          body: BlockStatement[6,8]
```

## prints {"mode":"beautify"}: code

```
({ a(b) {} });
```

## prints {"mode":"minify"}: code

```
({a(b){}});
```

## prints {"mode":"copy"}: code

```
({a(b){}});
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Property"],"exit":false,"at":[{"type":"Property","do":"setText","args":[{"Part":"kind"},"get"]}]}}: code

```
({a(b){}});
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Property"],"exit":false,"at":[{"type":"Property","do":"setText","args":[{"Part":"kind"},"get"]}]}}: visits

```
Property[2,8] !setText: javascript syntax: a Property's kind cannot be "get": a getter is a plain function of no parameters
```
