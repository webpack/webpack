## tokenizes: tokens

```
name[0,3] end=3
```

## parses: tree

```
Program[0,3] sourceType="module"
  body: ExpressionStatement[0,3]
    expression: Identifier[0,3] name="a𝐀"
```

## prints {"mode":"beautify"}: code

```
a𝐀;
```

## prints {"mode":"copy"}: code

```
a𝐀
```
