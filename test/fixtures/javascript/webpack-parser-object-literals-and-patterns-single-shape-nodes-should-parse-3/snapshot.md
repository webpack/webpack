## tokenizes: tokens

```
([0,1] {[1,2] name[3,4] :[4,5] num[6,7] ,[7,8] }[9,10] )[10,11] ;[11,12] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: ExpressionStatement[0,12]
    expression: ObjectExpression[1,10]
      properties: Property[3,7] kind="init"
        key: Identifier[3,4] name="a"
        value: Literal[6,7] value=1 raw="1"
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
({ a: 1, });
```
