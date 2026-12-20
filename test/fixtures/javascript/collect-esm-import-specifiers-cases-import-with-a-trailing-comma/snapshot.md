## tokenizes: tokens

```
import[0,6] ([6,7] string[7,12|8,11]="./a" ,[12,13] )[13,14] ;[14,15] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: ExpressionStatement[0,15]
    expression: ImportExpression[0,14]
      source: Literal[7,12] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
import("./a");
```

## prints {"mode":"copy"}: code

```
import("./a",);
```
