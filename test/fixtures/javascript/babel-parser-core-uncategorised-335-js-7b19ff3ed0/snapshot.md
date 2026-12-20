## tokenizes: tokens

```
([0,1] {[1,2] name[2,3] :[3,4] [[5,6] num[6,7] ][7,8] }[8,9] +/-[9,10] [[10,11] ][11,12] )[12,13] /[14,15] num[16,17] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: ExpressionStatement[0,17]
    expression: BinaryExpression[0,17] operator="/"
      left: BinaryExpression[1,12] operator="+"
        left: ObjectExpression[1,9]
          properties: Property[2,8] kind="init"
            key: Identifier[2,3] name="a"
            value: ArrayExpression[5,8]
              elements: Literal[6,7] value=1 raw="1"
        right: ArrayExpression[10,12]
      right: Literal[16,17] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
({ a: [1] } + []) / 2;
```

## prints {"mode":"minify"}: code

```
({a:[1]}+[])/2;
```

## prints {"mode":"copy"}: code

```
({a: [1]}+[]) / 2
```
