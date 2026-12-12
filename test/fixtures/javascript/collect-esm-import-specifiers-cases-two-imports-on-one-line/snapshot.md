## tokenizes: tokens

```
import[0,6] name[7,8] name[9,13] string[14,19|15,18]="./a" ;[19,20] import[21,27] name[28,29] name[30,34] string[35,40|36,39]="./b" ;[40,41] end=41
```

## parses: tree

```
Program[0,41] sourceType="module"
  body[0]: ImportDeclaration[0,20]
    specifiers: ImportDefaultSpecifier[7,8]
      local: Identifier[7,8] name="a"
    source: Literal[14,19] value="./a" raw="\"./a\""
  body[1]: ImportDeclaration[21,41]
    specifiers: ImportDefaultSpecifier[28,29]
      local: Identifier[28,29] name="b"
    source: Literal[35,40] value="./b" raw="\"./b\""
```

## prints {"mode":"beautify"}: code

```
import a from "./a";
import b from "./b";
```

## prints {"mode":"minify"}: code

```
import a from"./a";import b from"./b";
```

## prints {"mode":"copy"}: code

```
import a from "./a"; import b from "./b";
```
