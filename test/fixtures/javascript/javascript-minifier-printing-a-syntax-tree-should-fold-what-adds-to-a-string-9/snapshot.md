## tokenizes: tokens

```
name[0,1] =[1,2] typeof[2,8] name[9,10] +/-[10,11] [[11,12] num[12,13] ?[13,14] comment[14,25|16,23|14,16]/* null[25,29] :[29,30] null[30,34] ][34,35] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: ExpressionStatement[0,35]
    expression: AssignmentExpression[0,35] operator="="
      left: Identifier[0,1] name="a"
      right: BinaryExpression[2,35] operator="+"
        left: UnaryExpression[2,10] prefix operator="typeof"
          argument: Identifier[9,10] name="c"
        right: ArrayExpression[11,35]
          elements: ConditionalExpression[12,34]
            test: Literal[12,13] value=1 raw="1"
            consequent: Literal[25,29] raw="null"
            alternate: Literal[30,34] raw="null"
```

## prints {"mode":"beautify"}: code

```
a = typeof c + [1 ? null : null];
```

## prints {"mode":"minify"}: code

```
a=typeof c+[1?null:null];
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false,"format":{"comments":"some"}}: code

```
a=typeof c+[/*! keep */null];
```

## prints {"mode":"copy"}: code

```
a=typeof c+[1?/*! keep */null:null]
```
