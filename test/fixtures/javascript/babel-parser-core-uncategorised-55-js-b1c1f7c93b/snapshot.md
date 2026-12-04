## tokenizes: tokens

```
num[0,2] comment[3,18|5,18|3,5]// end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: ExpressionStatement[0,2]
    expression: Literal[0,2] value=42 raw="42"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
42;
```
