## tokenizes: tokens

```
num[0,2] comment[3,10|5,8|3,5]/* comment[11,21|13,19|11,13]/* end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: ExpressionStatement[0,2]
    expression: Literal[0,2] value=42 raw="42"
```

## prints {"mode":"beautify"}: code

```
42;
```

## prints {"mode":"copy"}: code

```
42 /*the*/ /*answer*/
```
