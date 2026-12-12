## tokenizes: tokens

```
export[0,6] *[7,8] name[9,13] string[14,19|15,18]="./a" name[20,26] {[27,28] name[29,33] :[33,34] string[35,41|36,40]="json" }[42,43] ;[43,44] export[45,51] *[52,53] name[54,56] name[57,58] name[59,63] string[64,69|65,68]="./b" with[70,74] {[75,76] name[77,81] :[81,82] string[83,89|84,88]="json" }[90,91] ;[91,92] end=93
```

## parses: tree

```
Program[0,93] sourceType="module"
  body[0]: ExportAllDeclaration[0,44]
    source: Literal[14,19] value="./a" raw="\"./a\""
    attributes: ImportAttribute[29,41]
      key: Identifier[29,33] name="type"
      value: Literal[35,41] value="json" raw="\"json\""
  body[1]: ExportAllDeclaration[45,92]
    exported: Identifier[57,58] name="b"
    source: Literal[64,69] value="./b" raw="\"./b\""
    attributes: ImportAttribute[77,89]
      key: Identifier[77,81] name="type"
      value: Literal[83,89] value="json" raw="\"json\""
```

## prints {"mode":"beautify"}: code

```
export * from "./a"assert{
  type: "json"
};
export * as b from "./b"with{
  type: "json"
};
```

## prints {"mode":"minify"}: code

```
export*from"./a"assert{type:"json"};export*as b from"./b"with{type:"json"};
```

## prints {"mode":"copy"}: code

```
export * from "./a" assert { type: "json" };
export * as b from "./b" with { type: "json" };

```
