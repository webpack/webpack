## tokenizes: tokens

```
import[0,6] {[7,8] string[9,14|10,13]="foo" name[15,17] name[18,21] ,[21,22] string[23,32|24,31]="default" name[33,35] name[36,39] }[40,41] name[42,46] string[47,57|48,56]="module-a" ;[57,58] export[59,65] *[66,67] name[68,70] string[71,76|72,75]="foo" name[77,81] string[82,92|83,91]="module-b" ;[92,93] export[94,100] {[101,102] default[103,110] name[111,113] string[114,120|115,119]="quux" }[121,122] name[123,127] string[128,138|129,137]="module-b" ;[138,139] end=140
```

## parses: tree

```
Program[0,140] sourceType="module"
  body[0]: ImportDeclaration[0,58]
    specifiers[0]: ImportSpecifier[9,21]
      imported: Literal[9,14] value="foo" raw="\"foo\""
      local: Identifier[18,21] name="bar"
    specifiers[1]: ImportSpecifier[23,39]
      imported: Literal[23,32] value="default" raw="\"default\""
      local: Identifier[36,39] name="qux"
    source: Literal[47,57] value="module-a" raw="\"module-a\""
  body[1]: ExportAllDeclaration[59,93]
    exported: Literal[71,76] value="foo" raw="\"foo\""
    source: Literal[82,92] value="module-b" raw="\"module-b\""
  body[2]: ExportNamedDeclaration[94,139]
    specifiers: ExportSpecifier[103,120]
      local: Identifier[103,110] name="default"
      exported: Literal[114,120] value="quux" raw="\"quux\""
    source: Literal[128,138] value="module-b" raw="\"module-b\""
```

## prints {"mode":"beautify"}: code

```
import { "foo" as bar, "default" as qux } from "module-a";
export * as "foo" from "module-b";
export { default as "quux" } from "module-b";
```

## prints {"mode":"minify"}: code

```
import{"foo"as bar,"default"as qux}from"module-a";export*as"foo"from"module-b";export{default as"quux"}from"module-b";
```

## prints {"mode":"copy"}: code

```
import { "foo" as bar, "default" as qux } from "module-a";
export * as "foo" from "module-b";
export { default as "quux" } from "module-b";

```
