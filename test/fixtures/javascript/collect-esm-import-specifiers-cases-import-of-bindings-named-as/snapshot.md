## tokenizes: tokens

```
import[0,6] {[7,8] name[9,11] ,[11,12] name[13,14] name[15,17] name[18,21] }[22,23] name[24,28] string[29,34|30,33]="./a" ;[34,35] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: ImportDeclaration[0,35]
    specifiers[0]: ImportSpecifier[9,11]
      imported: Identifier[9,11] name="as"
      local: Identifier[9,11] name="as"
    specifiers[1]: ImportSpecifier[13,21]
      imported: Identifier[13,14] name="b"
      local: Identifier[18,21] name="as2"
    source: Literal[29,34] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
import { as, b as as2 } from "./a";
```

## prints {"mode":"minify"}: code

```
import{as,b as as2}from"./a";
```
