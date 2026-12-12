## tokenizes: tokens

```
regexp[0,4|1,2|3,4]=/./d ;[4,5] end=6
```

## parses: tree

```
Program[0,6] sourceType="module"
  body: ExpressionStatement[0,5]
    expression: Literal[0,4] raw="/./d"
```

## prints {"mode":"beautify"}: code

```
/./d;
```

## prints {"mode":"copy"}: code

```
/./d;

```
