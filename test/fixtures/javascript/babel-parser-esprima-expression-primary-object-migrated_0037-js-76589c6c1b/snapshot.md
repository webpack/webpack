## tokenizes: tokens

```
([0,1] {[1,2] string[2,5|3,4]="[" :[5,6] num[7,9] }[9,10] )[10,11] end=11
```

## parses: tree

```
Program[0,11] sourceType="module"
  body: ExpressionStatement[0,11]
    expression: ObjectExpression[1,10]
      properties: Property[2,9] kind="init"
        key: Literal[2,5] value="[" raw="\"[\""
        value: Literal[7,9] value=42 raw="42"
```

## prints {"mode":"beautify"}: code

```
({ "[": 42 });
```

## prints {"mode":"minify"}: code

```
({"[":42});
```

## prints {"mode":"copy"}: code

```
({"[": 42})
```
