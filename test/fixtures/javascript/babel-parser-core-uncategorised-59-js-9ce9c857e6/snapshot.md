## tokenizes: tokens

```
comment[0,2|2,2|0,2]// num[3,5] end=5
```

## parses: tree

```
Program[0,5] sourceType="module"
  body: ExpressionStatement[3,5]
    expression: Literal[3,5] value=42 raw="42"
```

## prints {"mode":"beautify"}: code

```
42;
```

## prints {"mode":"copy"}: code

```
//
42
```
