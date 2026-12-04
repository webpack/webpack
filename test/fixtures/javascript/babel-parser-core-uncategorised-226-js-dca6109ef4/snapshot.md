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

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
a;
```
