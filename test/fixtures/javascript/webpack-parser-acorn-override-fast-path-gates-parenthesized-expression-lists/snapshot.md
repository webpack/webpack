## tokenizes: tokens

```
([0,1] ([1,2] ([2,3] name[3,8] )[8,9] )[9,10] )[10,11] ;[11,12] ([13,14] name[14,19] )[19,20] ;[20,21] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body[0]: ExpressionStatement[0,12]
    expression: Identifier[3,8] name="value"
  body[1]: ExpressionStatement[13,21]
    expression: Identifier[14,19] name="other"
```

## prints {"mode":"beautify"}: code

```
value;
other;
```

## prints {"mode":"minify"}: code

```
value;other;
```

## prints {"mode":"copy"}: code

```
(((value))); (other);
```
