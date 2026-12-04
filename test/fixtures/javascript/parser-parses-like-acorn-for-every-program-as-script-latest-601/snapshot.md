## tokenizes: tokens

```
import[0,11]="import" error[0,11]:invalid-escaped-reserved-word end=0
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: ExpressionStatement[0,17]
    expression: ImportExpression[0,16]
      source: Literal[12,15] value="a" raw="'a'"
```

## parses: errors

```
warning[0,11]:invalid-escaped-reserved-word
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Escape sequence in keyword import (1:0)
```
