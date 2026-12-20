## tokenizes: tokens

```
export[0,6] {[7,8] string[9,12|10,11]="a" name[13,15] string[16,19|17,18]="b" }[20,21] name[22,26] string[27,32|28,31]="./a" ;[32,33] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: ExportNamedDeclaration[0,33]
    specifiers: ExportSpecifier[9,19]
      local: Literal[9,12] value="a" raw="\"a\""
      exported: Literal[16,19] value="b" raw="\"b\""
    source: Literal[27,32] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
export { "a" as "b" } from "./a";
```

## prints {"mode":"minify"}: code

```
export{"a"as"b"}from"./a";
```
