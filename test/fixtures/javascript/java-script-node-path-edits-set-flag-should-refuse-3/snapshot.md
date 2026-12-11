## tokenizes: tokens

```
([0,1] {[1,2] name[2,3] }[3,4] )[4,5] ;[5,6] end=6
```

## parses: tree

```
Program[0,6] sourceType="module"
  body: ExpressionStatement[0,6]
    expression: ObjectExpression[1,4]
      properties: Property[2,3] shorthand kind="init"
        key: Identifier[2,3] name="a"
        value: Identifier[2,3] name="a"
```

## prints {"mode":"beautify"}: code

```
({ a: a });
```

## prints {"mode":"minify"}: code

```
({a:a});
```

## prints {"mode":"copy"}: code

```
({a});
```
