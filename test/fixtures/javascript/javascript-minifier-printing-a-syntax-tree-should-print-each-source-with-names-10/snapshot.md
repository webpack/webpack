## tokenizes: tokens

```
import[0,6] name[7,8] ,[8,9] {[10,11] name[11,12] name[13,15] name[16,17] ,[17,18] string[19,22|20,21]="d" name[23,25] name[26,27] }[27,28] name[29,33] string[34,37|35,36]="f" with[38,42] {[43,44] name[44,48] :[48,49] string[50,56|51,55]="json" }[56,57] ;[57,58] export[59,65] *[66,67] name[68,72] string[73,76|74,75]="g" ;[76,77] export[78,84] *[85,86] name[87,89] name[90,91] name[92,96] string[97,100|98,99]="i" ;[100,101] export[102,108] {[109,110] name[110,111] name[112,114] string[115,118|116,117]="z" }[118,119] ;[119,120] export[121,127] *[128,129] name[130,132] string[133,136|134,135]="*" name[137,141] string[142,145|143,144]="j" ;[145,146] import[147,153] *[154,155] name[156,158] name[159,161] name[162,166] string[167,170|168,169]="k" ;[170,171] import[172,178] string[179,182|180,181]="l" ;[182,183] end=183
```

## parses: tree

```
Program[0,183] sourceType="module"
  body[0]: ImportDeclaration[0,58]
    specifiers[0]: ImportDefaultSpecifier[7,8]
      local: Identifier[7,8] name="a"
    specifiers[1]: ImportSpecifier[11,17]
      imported: Identifier[11,12] name="b"
      local: Identifier[16,17] name="c"
    specifiers[2]: ImportSpecifier[19,27]
      imported: Literal[19,22] value="d" raw="\"d\""
      local: Identifier[26,27] name="e"
    source: Literal[34,37] value="f" raw="\"f\""
    attributes: ImportAttribute[44,56]
      key: Identifier[44,48] name="type"
      value: Literal[50,56] value="json" raw="\"json\""
  body[1]: ExportAllDeclaration[59,77]
    source: Literal[73,76] value="g" raw="\"g\""
  body[2]: ExportAllDeclaration[78,101]
    exported: Identifier[90,91] name="h"
    source: Literal[97,100] value="i" raw="\"i\""
  body[3]: ExportNamedDeclaration[102,120]
    specifiers: ExportSpecifier[110,118]
      local: Identifier[110,111] name="a"
      exported: Literal[115,118] value="z" raw="\"z\""
  body[4]: ExportAllDeclaration[121,146]
    exported: Literal[133,136] value="*" raw="\"*\""
    source: Literal[142,145] value="j" raw="\"j\""
  body[5]: ImportDeclaration[147,171]
    specifiers: ImportNamespaceSpecifier[154,161]
      local: Identifier[159,161] name="ns"
    source: Literal[167,170] value="k" raw="\"k\""
  body[6]: ImportDeclaration[172,183]
    source: Literal[179,182] value="l" raw="\"l\""
```

## prints {"mode":"beautify"}: code

```
import a, { b as c, "d" as e } from "f" with { type: "json" };
export * from "g";
export * as h from "i";
export { a as "z" };
export * as "*" from "j";
import * as ns from "k";
import "l";
```

## prints {"mode":"minify"}: code

```
import a,{b as c,"d"as e}from"f"with{type:"json"};export*from"g";export*as h from"i";export{a as"z"};export*as"*"from"j";import*as ns from"k";import"l";
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
export{default as"z"}from"f"with{type:"json"};export*from"g";export*as h from"i";export*as"*"from"j";import"k";import"l";
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
export{default as"z"}from"f"with{type:"json"};export*from"g";export*as h from"i";export*as"*"from"j";import"k";import"l";
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
export{default as"z"}from"f"with{type:"json"};export*from"g";export*as h from"i";export*as"*"from"j";import"k";import"l";
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
export{default as"z"}from"f"with{type:"json"}
export*from"g"
export*as h from"i"
export*as"*"from"j"
import"k"
import"l"

```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
export{default as"z"}from"f"with{type:"json"};export*from"g";export*as h from"i";export*as"*"from"j";import"k";import"l";
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
export{default as"z"}from"f"with{type:"json"};export*from"g";export*as h from"i";export*as"*"from"j";import"k";import"l";
```

## prints {"mode":"copy"}: code

```
import a, {b as c, "d" as e} from "f" with {type: "json"}; export * from "g"; export * as h from "i"; export {a as "z"}; export * as "*" from "j"; import * as ns from "k"; import "l";
```
