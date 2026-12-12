## tokenizes: tokens

```
import[0,6] name[7,8] name[9,13] string[14,19|15,18]="./a" name[20,26] {[27,28] name[29,33] :[33,34] string[35,41|36,40]="json" }[42,43] ;[43,44] import[45,51] name[52,53] name[54,58] string[59,64|60,63]="./b" with[65,69] {[70,71] name[72,76] :[76,77] string[78,84|79,83]="json" }[85,86] ;[86,87] end=87
```

## parses: tree

```
Program[0,87] sourceType="module"
  body[0]: ImportDeclaration[0,44]
    specifiers: ImportDefaultSpecifier[7,8]
      local: Identifier[7,8] name="a"
    source: Literal[14,19] value="./a" raw="\"./a\""
    attributes: ImportAttribute[29,41]
      key: Identifier[29,33] name="type"
      value: Literal[35,41] value="json" raw="\"json\""
  body[1]: ImportDeclaration[45,87]
    specifiers: ImportDefaultSpecifier[52,53]
      local: Identifier[52,53] name="b"
    source: Literal[59,64] value="./b" raw="\"./b\""
    attributes: ImportAttribute[72,84]
      key: Identifier[72,76] name="type"
      value: Literal[78,84] value="json" raw="\"json\""
```

## prints {"mode":"beautify"}: code

```
import a from "./a"assert{ type: "json" };
import b from "./b"with{ type: "json" };
```

## prints {"mode":"minify"}: code

```
import a from"./a"assert{type:"json"};import b from"./b"with{type:"json"};
```

## prints {"mode":"copy"}: code

```
import a from "./a" assert { type: "json" };
import b from "./b" with { type: "json" };
```
