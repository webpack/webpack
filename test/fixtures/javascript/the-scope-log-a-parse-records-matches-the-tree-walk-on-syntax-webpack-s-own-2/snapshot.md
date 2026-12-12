## tokenizes: tokens

```
[[0,1] name[1,2] =[3,4] num[5,6] ][6,7] =[8,9] name[10,11] ;[11,12] ([13,14] {[14,15] name[16,17] =[18,19] num[20,21] }[22,23] =[24,25] name[26,27] )[27,28] ;[28,29] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body[0]: ExpressionStatement[0,12]
    expression: AssignmentExpression[0,11] operator="="
      left: ArrayPattern[0,7]
        elements: AssignmentPattern[1,6]
          left: Identifier[1,2] name="x"
          right: Literal[5,6] value=1 raw="1"
      right: Identifier[10,11] name="y"
  body[1]: ExpressionStatement[13,29]
    expression: AssignmentExpression[14,27] operator="="
      left: ObjectPattern[14,23]
        properties: Property[16,21] shorthand kind="init"
          key: Identifier[16,17] name="z"
          value: AssignmentPattern[16,21]
            left: Identifier[16,17] name="z"
            right: Literal[20,21] value=2 raw="2"
      right: Identifier[26,27] name="w"
```

## prints {"mode":"beautify"}: code

```
[x = 1] = y;
({ z = 2 } = w);
```

## prints {"mode":"minify"}: code

```
[x=1]=y;({z=2}=w);
```

## prints {"mode":"copy"}: code

```
[x = 1] = y; ({ z = 2 } = w);
```
