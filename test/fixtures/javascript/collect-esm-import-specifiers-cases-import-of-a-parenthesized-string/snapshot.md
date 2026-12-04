## tokenizes: tokens

```
import[0,6] ([6,7] ([7,8] string[8,13|9,12]="./a" )[13,14] )[14,15] ;[15,16] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body: ExpressionStatement[0,16]
    expression: ImportExpression[0,15]
      source: Literal[8,13] value="./a" raw="\"./a\""
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
import("./a");
```
