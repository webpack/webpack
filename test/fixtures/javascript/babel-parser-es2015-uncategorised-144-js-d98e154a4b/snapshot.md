## tokenizes: tokens

```
([0,1] {[1,2] [[2,3] name[3,4] ][4,5] :[5,6] num[7,9] ,[9,10] name[11,12] :[12,13] num[14,16] }[16,17] )[17,18] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: ExpressionStatement[0,18]
    expression: ObjectExpression[1,17]
      properties[0]: Property[2,9] computed kind="init"
        key: Identifier[3,4] name="x"
        value: Literal[7,9] value=10 raw="10"
      properties[1]: Property[11,16] kind="init"
        key: Identifier[11,12] name="y"
        value: Literal[14,16] value=20 raw="20"
```

## prints {"mode":"beautify"}: code

```
({ [x]: 10, y: 20 });
```

## prints {"mode":"minify"}: code

```
({[x]:10,y:20});
```

## prints {"mode":"copy"}: code

```
({[x]: 10, y: 20})
```
