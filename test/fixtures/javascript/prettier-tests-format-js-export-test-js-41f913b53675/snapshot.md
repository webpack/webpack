## tokenizes: tokens

```
export[0,6] {[7,8] name[9,15] ,[15,16] name[17,23] name[24,26] name[27,41] ,[41,42] name[43,49] ,[49,50] name[51,57] name[58,60] name[61,75] ,[75,76] name[77,83] }[84,85] name[86,90] string[91,100|92,99]="exports" ;[100,101] export[103,109] *[110,111] name[112,114] name[115,117] name[118,122] string[123,128|124,127]="mod" ;[128,129] export[131,137] *[138,139] name[140,142] name[143,146] name[147,151] string[152,159|153,158]="./baz" ;[159,160] end=161
```

## parses: tree

```
Program[0,161] sourceType="module"
  body[0]: ExportNamedDeclaration[0,101]
    specifiers[0]: ExportSpecifier[9,15]
      local: Identifier[9,15] name="value1"
      exported: Identifier[9,15] name="value1"
    specifiers[1]: ExportSpecifier[17,41]
      local: Identifier[17,23] name="value2"
      exported: Identifier[27,41] name="value2_renamed"
    specifiers[2]: ExportSpecifier[43,49]
      local: Identifier[43,49] name="value3"
      exported: Identifier[43,49] name="value3"
    specifiers[3]: ExportSpecifier[51,75]
      local: Identifier[51,57] name="value4"
      exported: Identifier[61,75] name="value4_renamed"
    specifiers[4]: ExportSpecifier[77,83]
      local: Identifier[77,83] name="value5"
      exported: Identifier[77,83] name="value5"
    source: Literal[91,100] value="exports" raw="\"exports\""
  body[1]: ExportAllDeclaration[103,129]
    exported: Identifier[115,117] name="ns"
    source: Literal[123,128] value="mod" raw="\"mod\""
  body[2]: ExportAllDeclaration[131,160]
    exported: Identifier[143,146] name="foo"
    source: Literal[152,159] value="./baz" raw="\"./baz\""
```

## prints {"mode":"beautify"}: code

```
export {
  value1,
  value2 as value2_renamed,
  value3,
  value4 as value4_renamed,
  value5
} from "exports";

export * as ns from "mod";

export * as foo from "./baz";
```

## prints {"mode":"minify"}: code

```
export{value1,value2 as value2_renamed,value3,value4 as value4_renamed,value5}from"exports";export*as ns from"mod";export*as foo from"./baz";
```

## prints {"mode":"copy"}: code

```
export { value1, value2 as value2_renamed, value3, value4 as value4_renamed, value5 } from "exports";

export * as ns from "mod";

export * as foo from "./baz";

```
