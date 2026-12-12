## tokenizes: tokens

```
([0,1] {[1,2] num[3,12]=12513210n :[12,13] num[14,15] }[16,17] )[17,18] ;[18,19] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body: ExpressionStatement[0,19]
    expression: ObjectExpression[1,17]
      properties: Property[3,15] kind="init"
        key: Literal[3,12] value=12513210n raw="0xbeefban"
        value: Literal[14,15] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
({ 12513210: 0 });
```

## prints {"mode":"minify"}: code

```
({12513210:0});
```

## prints {"mode":"copy"}: code

```
({ 0xbeefban: 0 });

```
