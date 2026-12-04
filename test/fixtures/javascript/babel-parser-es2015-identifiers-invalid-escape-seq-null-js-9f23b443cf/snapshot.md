## tokenizes: tokens

```
null[0,9]="null" error[0,9]:invalid-escaped-reserved-word end=0
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: ExpressionStatement[0,9]
    expression: Literal[0,9] raw="null"
```

## parses: errors

```
warning[0,9]:invalid-escaped-reserved-word
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Escape sequence in keyword null (1:0)
```
