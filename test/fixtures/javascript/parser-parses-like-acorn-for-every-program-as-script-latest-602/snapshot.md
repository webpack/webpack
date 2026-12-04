## tokenizes: tokens

```
import[0,6] ([6,7] string[7,10|8,9]="x" ,[10,11] )[11,12] ;[12,13] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: ExpressionStatement[0,13]
    expression: ImportExpression[0,12]
      source: Literal[7,10] value="x" raw="'x'"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
import("x");
```
