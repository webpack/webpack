## tokenizes: tokens

```
import[0,6] ([6,7] string[7,12|8,11]="./a" )[12,13] ;[13,14] import[15,21] string[22,27|23,26]="./a" ;[27,28] end=28
```

## parses: tree

```
Program[0,28] sourceType="module"
  body[0]: ExpressionStatement[0,14]
    expression: ImportExpression[0,13]
      source: Literal[7,12] value="./a" raw="\"./a\""
  body[1]: ImportDeclaration[15,28]
    source: Literal[22,27] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
import("./a");
import "./a";
```

## prints {"mode":"minify"}: code

```
import("./a");import"./a";
```

## prints {"mode":"copy"}: code

```
import("./a"); import "./a";
```
