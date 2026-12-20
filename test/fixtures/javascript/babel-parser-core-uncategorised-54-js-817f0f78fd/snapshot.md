## tokenizes: tokens

```
comment[0,15|2,15|0,2]// num[16,18] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: ExpressionStatement[16,18]
    expression: Literal[16,18] value=42 raw="42"
```

## prints {"mode":"beautify"}: code

```
42;
```

## prints {"mode":"copy"}: code

```
// line comment
42
```
