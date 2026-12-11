## tokenizes: tokens

```
import[0,6] name[7,8] name[9,13] string[14,19|15,18]="./a" ;[19,20] import[21,27] {[28,29] name[30,31] }[32,33] name[34,38] string[39,44|40,43]="./a" ;[44,45] end=45
```

## parses: tree

```
Program[0,45] sourceType="module"
  body[0]: ImportDeclaration[0,20]
    specifiers: ImportDefaultSpecifier[7,8]
      local: Identifier[7,8] name="a"
    source: Literal[14,19] value="./a" raw="\"./a\""
  body[1]: ImportDeclaration[21,45]
    specifiers: ImportSpecifier[30,31]
      imported: Identifier[30,31] name="b"
      local: Identifier[30,31] name="b"
    source: Literal[39,44] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
import a from "./a";
import { b } from "./a";
```

## prints {"mode":"minify"}: code

```
import a from"./a";import{b}from"./a";
```

## prints {"mode":"copy"}: code

```
import a from "./a"; import { b } from "./a";
```
