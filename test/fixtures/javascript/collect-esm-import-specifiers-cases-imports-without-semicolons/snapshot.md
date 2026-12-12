## tokenizes: tokens

```
import[0,6] name[7,8] name[9,13] string[14,19|15,18]="./a" import[20,26] string[27,32|28,31]="./b" export[33,39] *[40,41] name[42,46] string[47,52|48,51]="./c" end=53
```

## parses: tree

```
Program[0,53] sourceType="module"
  body[0]: ImportDeclaration[0,19]
    specifiers: ImportDefaultSpecifier[7,8]
      local: Identifier[7,8] name="a"
    source: Literal[14,19] value="./a" raw="\"./a\""
  body[1]: ImportDeclaration[20,32]
    source: Literal[27,32] value="./b" raw="\"./b\""
  body[2]: ExportAllDeclaration[33,52]
    source: Literal[47,52] value="./c" raw="\"./c\""
```

## prints {"mode":"beautify"}: code

```
import a from "./a";
import "./b";
export * from "./c";
```

## prints {"mode":"minify"}: code

```
import a from"./a";import"./b";export*from"./c";
```

## prints {"mode":"copy"}: code

```
import a from "./a"
import "./b"
export * from "./c"

```
