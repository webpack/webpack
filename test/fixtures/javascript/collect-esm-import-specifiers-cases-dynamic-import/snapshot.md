## tokenizes: tokens

```
import[0,6] ([6,7] string[7,12|8,11]="./a" )[12,13] ;[13,14] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: ExpressionStatement[0,14]
    expression: ImportExpression[0,13]
      source: Literal[7,12] value="./a" raw="\"./a\""
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
import("./a");
```
