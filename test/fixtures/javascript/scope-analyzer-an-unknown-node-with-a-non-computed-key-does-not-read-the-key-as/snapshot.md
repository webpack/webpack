## tokenizes: tokens

```
([0,1] {[1,2] name[3,4] :[4,5] name[6,7] }[8,9] )[9,10] ;[10,11] end=11
```

## parses: tree

```
Program[0,11] sourceType="module"
  body: ExpressionStatement[0,11]
    expression: ObjectExpression[1,9]
      properties: Property[3,7] kind="init"
        key: Identifier[3,4] name="a"
        value: Identifier[6,7] name="b"
```

## prints {"mode":"beautify"}: code

```
({ a: b });
```

## prints {"mode":"minify"}: code

```
({a:b});
```
