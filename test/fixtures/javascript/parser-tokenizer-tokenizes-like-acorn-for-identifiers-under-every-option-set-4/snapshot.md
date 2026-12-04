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

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
a𝐀;
```
