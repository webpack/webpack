## tokenizes: tokens

```
comment[0,19|2,17|0,2]/* num[20,22] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: ExpressionStatement[20,22]
    expression: Literal[20,22] value=42 raw="42"
```

## prints {"mode":"beautify"}: code

```
42;
```

## prints {"mode":"copy"}: code

```
/* block comment */ 42
```
