## tokenizes: tokens

```
name[0,6]="a" end=6
```

## parses: tree

```
Program[0,6] sourceType="module"
  body: ExpressionStatement[0,6]
    expression: Identifier[0,6] name="a"
```

## prints {"mode":"beautify"}: code

```
a;
```

## prints {"mode":"copy"}: code

```
\u0061
```
