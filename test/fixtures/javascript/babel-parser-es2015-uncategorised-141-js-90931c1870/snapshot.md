## tokenizes: tokens

```
([0,1] {[1,2] [[2,3] name[3,4] ][4,5] :[5,6] num[7,9] }[9,10] )[10,11] end=11
```

## parses: tree

```
Program[0,11] sourceType="module"
  body: ExpressionStatement[0,11]
    expression: ObjectExpression[1,10]
      properties: Property[2,9] computed kind="init"
        key: Identifier[3,4] name="x"
        value: Literal[7,9] value=10 raw="10"
```

## prints {"mode":"beautify"}: code

```
({ [x]: 10 });
```

## prints {"mode":"minify"}: code

```
({[x]:10});
```

## prints {"mode":"copy"}: code

```
({[x]: 10})
```
