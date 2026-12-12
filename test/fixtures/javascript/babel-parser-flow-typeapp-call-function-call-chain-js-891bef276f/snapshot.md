## tokenizes: tokens

```
comment[0,8|2,8|0,2]// name[9,10] </>/<=/>=[10,11] name[11,12] </>/<=/>=[12,13] ([13,14] name[14,15] )[15,16] </>/<=/>=[16,17] name[17,18] </>/<=/>=[18,19] ([19,20] name[20,21] )[21,22] ;[22,23] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body: ExpressionStatement[9,23]
    expression: BinaryExpression[9,22] operator=">"
      left: BinaryExpression[9,18] operator="<"
        left: BinaryExpression[9,16] operator=">"
          left: BinaryExpression[9,12] operator="<"
            left: Identifier[9,10] name="f"
            right: Identifier[11,12] name="T"
          right: Identifier[14,15] name="x"
        right: Identifier[17,18] name="U"
      right: Identifier[20,21] name="y"
```

## prints {"mode":"beautify"}: code

```
f < T > x < U > y;
```

## prints {"mode":"minify"}: code

```
f<T>x<U>y;
```

## prints {"mode":"copy"}: code

```
// @flow
f<T>(x)<U>(y);

```
