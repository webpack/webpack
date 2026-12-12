## tokenizes: tokens

```
import[0,6] ([7,8] string[8,13|9,12]="./a" )[13,14] ;[14,15] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: ExpressionStatement[0,15]
    expression: ImportExpression[0,14]
      source: Literal[8,13] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
import("./a");
```

## prints {"mode":"copy"}: code

```
import ("./a");
```
