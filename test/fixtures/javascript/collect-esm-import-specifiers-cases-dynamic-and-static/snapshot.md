## tokenizes: tokens

```
import[0,6] string[7,12|8,11]="./a" ;[12,13] import[14,20] ([20,21] string[21,26|22,25]="./a" )[26,27] ;[27,28] end=28
```

## parses: tree

```
Program[0,28] sourceType="module"
  body[0]: ImportDeclaration[0,13]
    source: Literal[7,12] value="./a" raw="\"./a\""
  body[1]: ExpressionStatement[14,28]
    expression: ImportExpression[14,27]
      source: Literal[21,26] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
import "./a";
import("./a");
```

## prints {"mode":"minify"}: code

```
import"./a";import("./a");
```

## prints {"mode":"copy"}: code

```
import "./a"; import("./a");
```
