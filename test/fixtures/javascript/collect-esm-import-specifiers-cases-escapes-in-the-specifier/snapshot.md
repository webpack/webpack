## tokenizes: tokens

```
import[0,6] string[7,23|8,22]="./a..b" ;[23,24] import[25,31] ([31,32] string[32,42|33,41]="./c" )[42,43] ;[43,44] end=44
```

## parses: tree

```
Program[0,44] sourceType="module"
  body[0]: ImportDeclaration[0,24]
    source: Literal[7,23] value="./a..b" raw="\"./a\\x2e\\u{2e}b\""
  body[1]: ExpressionStatement[25,44]
    expression: ImportExpression[25,43]
      source: Literal[32,42] value="./c" raw="\"\\u002E/c\""
```

## prints {"mode":"beautify"}: code

```
import "./a..b";
import("./c");
```

## prints {"mode":"minify"}: code

```
import"./a..b";import("./c");
```

## prints {"mode":"copy"}: code

```
import "./a\x2e\u{2e}b"; import("\u002E/c");
```
