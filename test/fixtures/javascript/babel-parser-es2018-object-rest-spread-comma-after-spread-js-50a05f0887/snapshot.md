## tokenizes: tokens

```
([0,1] {[1,2] ...[2,5] name[5,6] ,[6,7] }[7,8] )[8,9] ;[9,10] end=10
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: ExpressionStatement[0,10]
    expression: ObjectExpression[1,8]
      properties: SpreadElement[2,6]
        argument: Identifier[5,6] name="a"
```

## prints {"mode":"beautify"}: code

```
({ ...a });
```

## prints {"mode":"minify"}: code

```
({...a});
```

## prints {"mode":"copy"}: code

```
({...a,});
```
