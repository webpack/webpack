## tokenizes: tokens

```
import[1,7] name[8,9] ,[9,10] {[11,12] name[13,14] name[15,17] name[18,19] ,[19,20] string[21,24|22,23]="d" name[25,27] name[28,29] }[30,31] name[32,36] string[37,40|38,39]="x" with[41,45] {[46,47] name[48,52] :[52,53] string[54,60|55,59]="json" }[61,62] ;[62,63] import[64,70] *[71,72] name[73,75] name[76,78] name[79,83] string[84,87|85,86]="y" ;[87,88] import[89,95] name[96,101] *[102,103] name[104,106] name[107,111] name[112,116] string[117,120|118,119]="z" ;[120,121] export[122,128] const[129,134] name[135,136] =[137,138] num[139,140] ;[140,141] export[142,148] default[149,156] class[157,162] extends[163,170] name[171,172] {[173,174] }[174,175] export[176,182] {[183,184] name[185,186] name[187,189] name[190,191] ,[191,192] name[193,194] }[195,196] ;[196,197] export[198,204] *[205,206] name[207,209] name[210,211] name[212,216] string[217,220|218,219]="x" ;[220,221] export[222,228] *[229,230] name[231,235] string[236,239|237,238]="x" with[240,244] {[245,246] name[247,251] :[251,252] string[253,259|254,258]="json" }[260,261] ;[261,262] name[263,268] import[269,275] ([275,276] string[276,279|277,278]="x" ,[279,280] {[281,282] with[283,287] :[287,288] {[289,290] name[291,295] :[295,296] string[297,303|298,302]="json" }[304,305] }[306,307] )[307,308] ;[308,309] import[310,316] .[316,317] name[317,321] .[321,322] name[322,325] ;[325,326] import[327,333] .[333,334] name[334,339] ([339,340] string[340,343|341,342]="x" )[343,344] ;[344,345] end=346
```

## parses: tree

```
Program[0,346] sourceType="module"
  body[0]: ImportDeclaration[1,63]
    specifiers[0]: ImportDefaultSpecifier[8,9]
      local: Identifier[8,9] name="a"
    specifiers[1]: ImportSpecifier[13,19]
      imported: Identifier[13,14] name="b"
      local: Identifier[18,19] name="c"
    specifiers[2]: ImportSpecifier[21,29]
      imported: Literal[21,24] value="d" raw="\"d\""
      local: Identifier[28,29] name="e"
    source: Literal[37,40] value="x" raw="\"x\""
    attributes: ImportAttribute[48,60]
      key: Identifier[48,52] name="type"
      value: Literal[54,60] value="json" raw="\"json\""
  body[1]: ImportDeclaration[64,88]
    specifiers: ImportNamespaceSpecifier[71,78]
      local: Identifier[76,78] name="ns"
    source: Literal[84,87] value="y" raw="\"y\""
  body[2]: ImportDeclaration[89,121] phase="defer"
    specifiers: ImportNamespaceSpecifier[102,111]
      local: Identifier[107,111] name="lazy"
    source: Literal[117,120] value="z" raw="\"z\""
  body[3]: ExportNamedDeclaration[122,141]
    declaration: VariableDeclaration[129,141] kind="const"
      declarations: VariableDeclarator[135,140]
        id: Identifier[135,136] name="f"
        init: Literal[139,140] value=1 raw="1"
  body[4]: ExportDefaultDeclaration[142,175]
    declaration: ClassDeclaration[157,175]
      superClass: Identifier[171,172] name="a"
      body: ClassBody[173,175]
  body[5]: ExportNamedDeclaration[176,197]
    specifiers[0]: ExportSpecifier[185,191]
      local: Identifier[185,186] name="f"
      exported: Identifier[190,191] name="g"
    specifiers[1]: ExportSpecifier[193,194]
      local: Identifier[193,194] name="c"
      exported: Identifier[193,194] name="c"
  body[6]: ExportAllDeclaration[198,221]
    exported: Identifier[210,211] name="h"
    source: Literal[217,220] value="x" raw="\"x\""
  body[7]: ExportAllDeclaration[222,262]
    source: Literal[236,239] value="x" raw="\"x\""
    attributes: ImportAttribute[247,259]
      key: Identifier[247,251] name="type"
      value: Literal[253,259] value="json" raw="\"json\""
  body[8]: ExpressionStatement[263,309]
    expression: AwaitExpression[263,308]
      argument: ImportExpression[269,308]
        source: Literal[276,279] value="x" raw="\"x\""
        options: ObjectExpression[281,307]
          properties: Property[283,305] kind="init"
            key: Identifier[283,287] name="with"
            value: ObjectExpression[289,305]
              properties: Property[291,303] kind="init"
                key: Identifier[291,295] name="type"
                value: Literal[297,303] value="json" raw="\"json\""
  body[9]: ExpressionStatement[310,326]
    expression: MemberExpression[310,325]
      object: MetaProperty[310,321]
        meta: Identifier[310,316] name="import"
        property: Identifier[317,321] name="meta"
      property: Identifier[322,325] name="url"
  body[10]: ExpressionStatement[327,345]
    expression: ImportExpression[327,344] phase="defer"
      source: Literal[340,343] value="x" raw="\"x\""
```

## prints {"mode":"beautify"}: code

```
import a, { b as c, "d" as e } from "x" with { type: "json" };
import * as ns from "y";
import defer * as lazy from "z";
export const f = 1;
export default class extends a {}
export { f as g, c };
export * as h from "x";
export * from "x" with { type: "json" };
await import("x", { with: { type: "json" } });
import.meta.url;
import.defer("x");
```

## prints {"mode":"minify"}: code

```
import a,{b as c,"d"as e}from"x"with{type:"json"};import*as ns from"y";import defer*as lazy from"z";export const f=1;export default class extends a{}export{f as g,c};export*as h from"x";export*from"x"with{type:"json"};await import("x",{with:{type:"json"}});import.meta.url;import.defer("x");
```

## prints {"mode":"copy"}: code

```

import a, { b as c, "d" as e } from "x" with { type: "json" };
import * as ns from "y";
import defer * as lazy from "z";
export const f = 1;
export default class extends a {}
export { f as g, c };
export * as h from "x";
export * from "x" with { type: "json" };
await import("x", { with: { type: "json" } });
import.meta.url;
import.defer("x");

```
