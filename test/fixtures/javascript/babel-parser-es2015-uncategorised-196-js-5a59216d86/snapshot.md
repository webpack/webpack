## tokenizes: tokens

```
regexp[0,33|1,31|32,33]=/[\uD834\uDF06-\uD834\uDF08a-z]/u end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: ExpressionStatement[0,33]
    expression: Literal[0,33] raw="/[\\uD834\\uDF06-\\uD834\\uDF08a-z]/u"
```

## prints {"mode":"beautify"}: code

```
/[\uD834\uDF06-\uD834\uDF08a-z]/u;
```

## prints {"mode":"copy"}: code

```
/[\uD834\uDF06-\uD834\uDF08a-z]/u
```
