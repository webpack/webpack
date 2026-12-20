## tokenizes: tokens

```
comment[0,7|2,5|0,2]/* import[8,14] name[15,16] name[17,21] string[22,25|23,24]="c" ;[25,26] name[27,28] ;[28,29] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body[0]: ImportDeclaration[8,26]
    specifiers: ImportDefaultSpecifier[15,16]
      local: Identifier[15,16] name="b"
    source: Literal[22,25] value="c" raw="'c'"
  body[1]: ExpressionStatement[27,29]
    expression: Identifier[27,28] name="b"
```

## prints {"mode":"beautify"}: code

```
import b from "c";
b;
```

## prints {"mode":"minify"}: code

```
import b from"c";b;
```

## prints {"mode":"copy"}: code

```
/* a */ import b from 'c'; b;
```
