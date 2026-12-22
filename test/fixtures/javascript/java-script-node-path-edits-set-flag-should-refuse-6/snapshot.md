## tokenizes: tokens

```
([0,1] {[1,2] name[2,3] :[3,4] num[4,5] }[5,6] )[6,7] ;[7,8] end=8
```

## parses: tree

```
Program[0,8] sourceType="module"
  body: ExpressionStatement[0,8]
    expression: ObjectExpression[1,6]
      properties: Property[2,5] kind="init"
        key: Identifier[2,3] name="a"
        value: Literal[4,5] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
({ a: 1 });
```

## prints {"mode":"minify"}: code

```
({a:1});
```

## prints {"mode":"copy"}: code

```
({a:1});
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Property"],"exit":false,"at":[{"type":"Property","do":"setFlag","args":[{"Flag":"method"},true]}]}}: code

```
({a:1});
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Property"],"exit":false,"at":[{"type":"Property","do":"setFlag","args":[{"Flag":"method"},true]}]}}: visits

```
Property[2,5] !setFlag: javascript syntax: a Property's method cannot be set: its value is no plain function
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Property"],"exit":false,"at":[{"type":"Property","do":"setText","args":[{"Part":"kind"},"method"]}]}}: code

```
({a:1});
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Property"],"exit":false,"at":[{"type":"Property","do":"setText","args":[{"Part":"kind"},"method"]}]}}: visits

```
Property[2,5] !setText: javascript syntax: a Property's kind cannot be "method": a property is init, get or set
```
