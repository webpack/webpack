## tokenizes: tokens

```
([0,1] {[1,2] name[2,3] :[3,4] name[4,5] }[5,6] )[6,7] ;[7,8] end=8
```

## parses: tree

```
Program[0,8] sourceType="module"
  body: ExpressionStatement[0,8]
    expression: ObjectExpression[1,6]
      properties: Property[2,5] kind="init"
        key: Identifier[2,3] name="a"
        value: Identifier[4,5] name="b"
```

## prints {"mode":"beautify"}: code

```
({ a: b });
```

## prints {"mode":"minify"}: code

```
({a:b});
```

## prints {"mode":"copy"}: code

```
({a:b});
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Property"],"exit":false,"at":[{"type":"Property","do":"setFlag","args":[{"Flag":"shorthand"},true]}]}}: code

```
({a:b});
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Property"],"exit":false,"at":[{"type":"Property","do":"setFlag","args":[{"Flag":"shorthand"},true]}]}}: visits

```
Property[2,5] !setFlag: javascript syntax: a Property's shorthand cannot be set: its key and value are not one name
```
