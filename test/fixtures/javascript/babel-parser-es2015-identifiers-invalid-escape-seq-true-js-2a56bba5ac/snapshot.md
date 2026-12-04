## tokenizes: tokens

```
true[0,9]="true" error[0,9]:invalid-escaped-reserved-word end=0
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: ExpressionStatement[0,9]
    expression: Literal[0,9] value=true raw="true"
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
throws: Escape sequence in keyword true (1:0)
```
