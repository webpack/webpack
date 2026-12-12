## tokenizes: tokens

```
comment[0,16|2,16|0,2]// comment[18,36|20,36|18,20]// num[37,39] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body: ExpressionStatement[37,39]
    expression: Literal[37,39] value=42 raw="42"
```

## prints {"mode":"beautify"}: code

```
42;
```

## prints {"mode":"copy"}: code

```
// Hello, world!

//   Another hello
42
```
