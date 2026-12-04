## tokenizes: tokens

```
import[0,6] .[6,7] name[7,12] ([12,13] string[13,16|14,15]="x" )[16,17] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: ExpressionStatement[0,17]
    expression: ImportExpression[0,17] phase="defer"
      source: Literal[13,16] value="x" raw="\"x\""
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
import.defer("x");
```

## parses {"entry":"parseProgram","options":{"sourceType":"script"}}: tree

```
Program[0,17] sourceType="script"
  body: ExpressionStatement[0,17]
    expression: ImportExpression[0,17] phase="defer"
      source: Literal[13,16] value="x" raw="\"x\""
```
