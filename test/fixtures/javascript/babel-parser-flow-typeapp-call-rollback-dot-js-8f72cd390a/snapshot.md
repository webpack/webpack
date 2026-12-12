## tokenizes: tokens

```
comment[0,8|2,8|0,2]// name[9,10] </>/<=/>=[10,11] name[11,12] </>/<=/>=[12,13] num[13,15]=0 ;[15,16] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: ExpressionStatement[9,16]
    expression: BinaryExpression[9,15] operator=">"
      left: BinaryExpression[9,12] operator="<"
        left: Identifier[9,10] name="f"
        right: Identifier[11,12] name="T"
      right: Literal[13,15] value=0 raw=".0"
```

## prints {"mode":"beautify"}: code

```
f < T > 0;
```

## prints {"mode":"minify"}: code

```
f<T>0;
```

## prints {"mode":"copy"}: code

```
// @flow
f<T>.0;

```
