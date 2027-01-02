## tokenizes: tokens

```
import[0,6] name[7,8] ,[8,9] *[10,11] name[12,14] name[15,16] name[17,21] string[22,25|23,24]="c" ;[25,26] import[27,33] {[34,35] }[35,36] name[37,41] string[42,45|43,44]="a" ;[45,46] import[47,53] {[54,55] name[56,57] name[58,60] name[61,62] }[63,64] name[65,69] string[70,73|71,72]="b" ;[73,74] import[75,81] {[82,83] string[84,87|85,86]="e" name[88,90] name[91,92] }[93,94] name[95,99] string[100,103|101,102]="b" ;[103,104] import[105,111] {[112,113] string[114,119|115,118]="a b" name[120,122] name[123,124] }[125,126] name[127,131] string[132,135|133,134]="d" ;[135,136] export[137,143] {[144,145] }[145,146] ;[146,147] export[148,154] {[155,156] name[157,158] name[159,161] default[162,169] }[170,171] ;[171,172] export[173,179] {[180,181] string[182,187|183,186]="a b" name[188,190] name[191,192] }[193,194] name[195,199] string[200,203|201,202]="d" ;[203,204] export[205,211] *[212,213] name[214,216] string[217,222|218,221]="a b" name[223,227] string[228,231|229,230]="c" ;[231,232] export[233,239] {[240,241] name[242,243] name[244,246] string[247,250|248,249]="a" }[251,252] ;[252,253] export[254,260] {[261,262] name[263,264] name[265,267] string[268,271|269,270]="h" }[272,273] ;[273,274] export[275,281] *[282,283] name[284,288] string[289,292|290,291]="x" with[293,297] {[298,299] name[300,304] :[304,305] string[306,312|307,311]="json" }[313,314] ;[314,315] export[316,322] {[323,324] name[325,326] }[327,328] name[329,333] string[334,337|335,336]="z" with[338,342] {[343,344] name[345,349] :[349,350] string[351,357|352,356]="json" }[358,359] ;[359,360] import[361,367] name[368,369] name[370,374] string[375,378|376,377]="k" with[379,383] {[384,385] name[386,395] :[395,396] string[397,400|398,399]="x" }[401,402] ;[402,403] end=403
```

## parses: tree

```
Program[0,403] sourceType="module"
  body[0]: ImportDeclaration[0,26]
    specifiers[0]: ImportDefaultSpecifier[7,8]
      local: Identifier[7,8] name="a"
    specifiers[1]: ImportNamespaceSpecifier[10,16]
      local: Identifier[15,16] name="b"
    source: Literal[22,25] value="c" raw="'c'"
  body[1]: ImportDeclaration[27,46]
    source: Literal[42,45] value="a" raw="'a'"
  body[2]: ImportDeclaration[47,74]
    specifiers: ImportSpecifier[56,62]
      imported: Identifier[56,57] name="d"
      local: Identifier[61,62] name="d"
    source: Literal[70,73] value="b" raw="'b'"
  body[3]: ImportDeclaration[75,104]
    specifiers: ImportSpecifier[84,92]
      imported: Literal[84,87] value="e" raw="'e'"
      local: Identifier[91,92] name="e"
    source: Literal[100,103] value="b" raw="'b'"
  body[4]: ImportDeclaration[105,136]
    specifiers: ImportSpecifier[114,124]
      imported: Literal[114,119] value="a b" raw="'a b'"
      local: Identifier[123,124] name="f"
    source: Literal[132,135] value="d" raw="'d'"
  body[5]: ExportNamedDeclaration[137,147]
  body[6]: ExportNamedDeclaration[148,172]
    specifiers: ExportSpecifier[157,169]
      local: Identifier[157,158] name="a"
      exported: Identifier[162,169] name="default"
  body[7]: ExportNamedDeclaration[173,204]
    specifiers: ExportSpecifier[182,192]
      local: Literal[182,187] value="a b" raw="'a b'"
      exported: Identifier[191,192] name="g"
    source: Literal[200,203] value="d" raw="'d'"
  body[8]: ExportAllDeclaration[205,232]
    exported: Literal[217,222] value="a b" raw="'a b'"
    source: Literal[228,231] value="c" raw="'c'"
  body[9]: ExportNamedDeclaration[233,253]
    specifiers: ExportSpecifier[242,250]
      local: Identifier[242,243] name="a"
      exported: Literal[247,250] value="a" raw="'a'"
  body[10]: ExportNamedDeclaration[254,274]
    specifiers: ExportSpecifier[263,271]
      local: Identifier[263,264] name="b"
      exported: Literal[268,271] value="h" raw="'h'"
  body[11]: ExportAllDeclaration[275,315]
    source: Literal[289,292] value="x" raw="'x'"
    attributes: ImportAttribute[300,312]
      key: Identifier[300,304] name="type"
      value: Literal[306,312] value="json" raw="'json'"
  body[12]: ExportNamedDeclaration[316,360]
    specifiers: ExportSpecifier[325,326]
      local: Identifier[325,326] name="y"
      exported: Identifier[325,326] name="y"
    source: Literal[334,337] value="z" raw="'z'"
    attributes: ImportAttribute[345,357]
      key: Identifier[345,349] name="type"
      value: Literal[351,357] value="json" raw="'json'"
  body[13]: ImportDeclaration[361,403]
    specifiers: ImportDefaultSpecifier[368,369]
      local: Identifier[368,369] name="j"
    source: Literal[375,378] value="k" raw="'k'"
    attributes: ImportAttribute[386,400]
      key: Identifier[386,395] name="__proto__"
      value: Literal[397,400] value="x" raw="'x'"
```

## prints {"mode":"beautify"}: code

```
import a, * as b from "c";
import "a";
import { d } from "b";
import { e } from "b";
import { "a b" as f } from "d";
export {};
export { a as default };
export { "a b" as g } from "d";
export * as "a b" from "c";
export { a };
export { b as "h" };
export * from "x" with { type: "json" };
export { y } from "z" with { type: "json" };
import j from "k" with { __proto__: "x" };
```

## prints {"mode":"minify"}: code

```
import a,*as b from"c";import"a";import{d}from"b";import{e}from"b";import{"a b"as f}from"d";export{};export{a as default};export{"a b"as g}from"d";export*as"a b"from"c";export{a};export{b as"h"};export*from"x"with{type:"json"};export{y}from"z"with{type:"json"};import j from"k"with{__proto__:"x"};
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
import a,*as h from"c";import"a";import"b";import"d";export{};export{a as default,a,h};export{"a b"as g}from"d";export*as"a b"from"c";export*from"x"with{type:"json"};export{y}from"z"with{type:"json"};import"k"with{__proto__:"x"};
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
import a,*as h from"c";import"a";import"b";import"d";export{};export{a as default,a,h};export{"a b"as g}from"d";export*as"a b"from"c";export*from"x"with{type:"json"};export{y}from"z"with{type:"json"};import"k"with{__proto__:"x"};
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
import a,*as b from'c';import'a';import'b';import'd';export{};export{a as default,a,b as'h'};export{'a b'as g}from'd';export*as'a b'from'c';export*from'x'with{type:'json'};export{y}from'z'with{type:'json'};import'k'with{__proto__:'x'};
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
import a,*as h from"c"
import"a"
import"b"
import"d"
export{}
export{a as default,a,h}
export{"a b"as g}from"d"
export*as"a b"from"c"
export*from"x"with{type:"json"}
export{y}from"z"with{type:"json"}
import"k"with{__proto__:"x"}

```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
import a,*as h from"c";import"a";import"b";import"d";export{};export{a as default,a,h};export{"a b"as g}from"d";export*as"a b"from"c";export*from"x"with{type:"json"};export{y}from"z"with{type:"json"};import"k"with{__proto__:"x"};
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
import a,*as h from"c";import"a";import"b";import"d";export{};export{a as default,a,h};export{"a b"as g}from"d";export*as"a b"from"c";export*from"x"with{type:"json"};export{y}from"z"with{type:"json"};import"k"with{__proto__:"x"};
```

## prints {"mode":"copy"}: code

```
import a, * as b from 'c'; import {} from 'a'; import { d as d } from 'b'; import { 'e' as e } from 'b'; import { 'a b' as f } from 'd'; export {}; export { a as default }; export { 'a b' as g } from 'd'; export * as 'a b' from 'c'; export { a as 'a' }; export { b as 'h' }; export * from 'x' with { type: 'json' }; export { y } from 'z' with { type: 'json' }; import j from 'k' with { __proto__: 'x' };
```
