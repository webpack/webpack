## tokenizes: tokens

```
([0,1] {[1,2] [[2,3] string[3,6|4,5]="x" +/-[7,8] string[9,12|10,11]="y" ][12,13] :[13,14] num[15,17] }[17,18] )[18,19] end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body: ExpressionStatement[0,19]
    expression: ObjectExpression[1,18]
      properties: Property[2,17] computed kind="init"
        key: BinaryExpression[3,12] operator="+"
          left: Literal[3,6] value="x" raw="\"x\""
          right: Literal[9,12] value="y" raw="\"y\""
        value: Literal[15,17] value=10 raw="10"
```

## prints {"mode":"beautify"}: code

```
({ ["x" + "y"]: 10 });
```

## prints {"mode":"minify"}: code

```
({["x"+"y"]:10});
```

## prints {"mode":"copy"}: code

```
({["x" + "y"]: 10})
```
