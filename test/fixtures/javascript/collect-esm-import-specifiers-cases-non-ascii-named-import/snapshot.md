## tokenizes: tokens

```
import[0,6] {[7,8] name[9,10] name[11,13] name[14,15] }[16,17] name[18,22] string[23,28|24,27]="./a" ;[28,29] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: ImportDeclaration[0,29]
    specifiers: ImportSpecifier[9,15]
      imported: Identifier[9,10] name="é"
      local: Identifier[14,15] name="b"
    source: Literal[23,28] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
import { é as b } from "./a";
```

## prints {"mode":"minify"}: code

```
import{é as b}from"./a";
```
