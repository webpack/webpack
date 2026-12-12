## tokenizes: tokens

```
comment[0,4|2,2|0,2]/* num[4,6] end=6
```

## parses: tree

```
Program[0,6] sourceType="module"
  body: ExpressionStatement[4,6]
    expression: Literal[4,6] value=42 raw="42"
```

## prints {"mode":"beautify"}: code

```
42;
```

## prints {"mode":"copy"}: code

```
/**/42
```
