## tokenizes: tokens

```
name[0,7]="aa" end=7
```

## parses: tree

```
Program[0,7] sourceType="module"
  body: ExpressionStatement[0,7]
    expression: Identifier[0,7] name="aa"
```

## prints {"mode":"beautify"}: code

```
aa;
```

## prints {"mode":"copy"}: code

```
a\u0061
```
