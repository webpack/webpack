## tokenizes: tokens

```
import[0,6] {[7,8] name[9,10] ,[10,11] name[12,13] name[14,16] name[17,18] }[19,20] name[21,25] string[26,31|27,30]="./a" ;[31,32] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body: ImportDeclaration[0,32]
    specifiers[0]: ImportSpecifier[9,10]
      imported: Identifier[9,10] name="a"
      local: Identifier[9,10] name="a"
    specifiers[1]: ImportSpecifier[12,18]
      imported: Identifier[12,13] name="b"
      local: Identifier[17,18] name="c"
    source: Literal[26,31] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
import { a, b as c } from "./a";
```

## prints {"mode":"minify"}: code

```
import{a,b as c}from"./a";
```
