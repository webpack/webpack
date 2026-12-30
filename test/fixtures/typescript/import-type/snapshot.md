## blanks: code

```
;                                   
;                                    
;                                             
;                                            
import {         d } from "./mixed";
import { e,        } from "./mixed";
import {                } from "./only-types";
import I, {        } from "./default-and-type";
import {         } from "./named-type";
import {              } from "./type-named-as";
import type from "./default-named-type";
import "./side-effect";
console.log(d, e, I, as, type);

```

## tokenizes: tokens

```
;[0,1] ;[37,38] ;[75,76] ;[122,123] import[168,174] {[175,176] name[185,186] }[187,188] name[189,193] string[194,203|195,202]="./mixed" ;[203,204] import[205,211] {[212,213] name[214,215] ,[215,216] }[224,225] name[226,230] string[231,240|232,239]="./mixed" ;[240,241] import[242,248] {[249,250] }[266,267] name[268,272] string[273,287|274,286]="./only-types" ;[287,288] import[289,295] name[296,297] ,[297,298] {[299,300] }[308,309] name[310,314] string[315,335|316,334]="./default-and-type" ;[335,336] import[337,343] {[344,345] }[354,355] name[356,360] string[361,375|362,374]="./named-type" ;[375,376] import[377,383] {[384,385] }[399,400] name[401,405] string[406,423|407,422]="./type-named-as" ;[423,424] import[425,431] name[432,436] name[437,441] string[442,464|443,463]="./default-named-type" ;[464,465] import[466,472] string[473,488|474,487]="./side-effect" ;[488,489] name[490,497] .[497,498] name[498,501] ([501,502] name[502,503] ,[503,504] name[505,506] ,[506,507] name[508,509] ,[509,510] name[511,513] ,[513,514] name[515,519] )[519,520] ;[520,521] end=522
```

## parses: tree

```
Program[0,522] sourceType="module"
  body[0]: ImportDeclaration[168,204]
    specifiers: ImportSpecifier[185,186]
      imported: Identifier[185,186] name="d"
      local: Identifier[185,186] name="d"
    source: Literal[194,203] value="./mixed" raw="\"./mixed\""
  body[1]: ImportDeclaration[205,241]
    specifiers: ImportSpecifier[214,215]
      imported: Identifier[214,215] name="e"
      local: Identifier[214,215] name="e"
    source: Literal[231,240] value="./mixed" raw="\"./mixed\""
  body[2]: ImportDeclaration[242,288]
    source: Literal[273,287] value="./only-types" raw="\"./only-types\""
  body[3]: ImportDeclaration[289,336]
    specifiers: ImportDefaultSpecifier[296,297]
      local: Identifier[296,297] name="I"
    source: Literal[315,335] value="./default-and-type" raw="\"./default-and-type\""
  body[4]: ImportDeclaration[337,376]
    source: Literal[361,375] value="./named-type" raw="\"./named-type\""
  body[5]: ImportDeclaration[377,424]
    source: Literal[406,423] value="./type-named-as" raw="\"./type-named-as\""
  body[6]: ImportDeclaration[425,465]
    specifiers: ImportDefaultSpecifier[432,436]
      local: Identifier[432,436] name="type"
    source: Literal[442,464] value="./default-named-type" raw="\"./default-named-type\""
  body[7]: ImportDeclaration[466,489]
    source: Literal[473,488] value="./side-effect" raw="\"./side-effect\""
  body[8]: ExpressionStatement[490,521]
    expression: CallExpression[490,520]
      callee: MemberExpression[490,501]
        object: Identifier[490,497] name="console"
        property: Identifier[498,501] name="log"
      arguments[0]: Identifier[502,503] name="d"
      arguments[1]: Identifier[505,506] name="e"
      arguments[2]: Identifier[508,509] name="I"
      arguments[3]: Identifier[511,513] name="as"
      arguments[4]: Identifier[515,519] name="type"
```

## prints {"mode":"beautify"}: code

```
import { d } from "./mixed";
import { e } from "./mixed";
import "./only-types";
import I from "./default-and-type";
import "./named-type";
import "./type-named-as";
import type from "./default-named-type";
import "./side-effect";
console.log(d, e, I, as, type);
```

## prints {"mode":"minify"}: code

```
import{d}from"./mixed";import{e}from"./mixed";import"./only-types";import I from"./default-and-type";import"./named-type";import"./type-named-as";import type from"./default-named-type";import"./side-effect";console.log(d,e,I,as,type);
```

## prints {"mode":"copy"}: code

```
;                                   
;                                    
;                                             
;                                            
import {         d } from "./mixed";
import { e,        } from "./mixed";
import {                } from "./only-types";
import I, {        } from "./default-and-type";
import {         } from "./named-type";
import {              } from "./type-named-as";
import type from "./default-named-type";
import "./side-effect";
console.log(d, e, I, as, type);

```

## writes TypeScript's nodes: tree

```
Program[0,522] sourceType="module"
  body[0]: ImportDeclaration[0,36] importKind="type"
    specifiers[0]: ImportSpecifier[14,15] importKind="value"
      imported: Identifier[14,15] name="A"
      local: Identifier[14,15] name="A"
    specifiers[1]: ImportSpecifier[17,18] importKind="value"
      imported: Identifier[17,18] name="B"
      local: Identifier[17,18] name="B"
    source: Literal[26,35] value="./types" raw="\"./types\""
  body[1]: ImportDeclaration[37,74] importKind="type"
    specifiers: ImportDefaultSpecifier[49,56]
      local: Identifier[49,56] name="Default"
    source: Literal[62,73] value="./default" raw="\"./default\""
  body[2]: ImportDeclaration[75,121] importKind="type"
    specifiers: ImportNamespaceSpecifier[87,101]
      local: Identifier[92,101] name="Namespace"
    source: Literal[107,120] value="./namespace" raw="\"./namespace\""
  body[3]: TSImportEqualsDeclaration[122,167] importKind="type"
    id: Identifier[134,142] name="Required"
    moduleReference: TSExternalModuleReference[145,166]
      expression: Literal[153,165] value="./required" raw="\"./required\""
  body[4]: ImportDeclaration[168,204] importKind="value"
    specifiers[0]: ImportSpecifier[177,183] importKind="type"
      imported: Identifier[182,183] name="C"
      local: Identifier[182,183] name="C"
    specifiers[1]: ImportSpecifier[185,186] importKind="value"
      imported: Identifier[185,186] name="d"
      local: Identifier[185,186] name="d"
    source: Literal[194,203] value="./mixed" raw="\"./mixed\""
  body[5]: ImportDeclaration[205,241] importKind="value"
    specifiers[0]: ImportSpecifier[214,215] importKind="value"
      imported: Identifier[214,215] name="e"
      local: Identifier[214,215] name="e"
    specifiers[1]: ImportSpecifier[217,223] importKind="type"
      imported: Identifier[222,223] name="F"
      local: Identifier[222,223] name="F"
    source: Literal[231,240] value="./mixed" raw="\"./mixed\""
  body[6]: ImportDeclaration[242,288] importKind="value"
    specifiers[0]: ImportSpecifier[251,257] importKind="type"
      imported: Identifier[256,257] name="G"
      local: Identifier[256,257] name="G"
    specifiers[1]: ImportSpecifier[259,265] importKind="type"
      imported: Identifier[264,265] name="H"
      local: Identifier[264,265] name="H"
    source: Literal[273,287] value="./only-types" raw="\"./only-types\""
  body[7]: ImportDeclaration[289,336] importKind="value"
    specifiers[0]: ImportDefaultSpecifier[296,297]
      local: Identifier[296,297] name="I"
    specifiers[1]: ImportSpecifier[301,307] importKind="type"
      imported: Identifier[306,307] name="J"
      local: Identifier[306,307] name="J"
    source: Literal[315,335] value="./default-and-type" raw="\"./default-and-type\""
  body[8]: ImportDeclaration[337,376] importKind="value"
    specifiers: ImportSpecifier[346,353] importKind="type"
      imported: Identifier[351,353] name="as"
      local: Identifier[351,353] name="as"
    source: Literal[361,375] value="./named-type" raw="\"./named-type\""
  body[9]: ImportDeclaration[377,424] importKind="value"
    specifiers: ImportSpecifier[386,398] importKind="type"
      imported: Identifier[391,393] name="as"
      local: Identifier[397,398] name="K"
    source: Literal[406,423] value="./type-named-as" raw="\"./type-named-as\""
  body[10]: ImportDeclaration[425,465] importKind="value"
    specifiers: ImportDefaultSpecifier[432,436]
      local: Identifier[432,436] name="type"
    source: Literal[442,464] value="./default-named-type" raw="\"./default-named-type\""
  body[11]: ImportDeclaration[466,489] importKind="value"
    source: Literal[473,488] value="./side-effect" raw="\"./side-effect\""
  body[12]: ExpressionStatement[490,521]
    expression: CallExpression[490,520]
      callee: MemberExpression[490,501]
        object: Identifier[490,497] name="console"
        property: Identifier[498,501] name="log"
      arguments[0]: Identifier[502,503] name="d"
      arguments[1]: Identifier[505,506] name="e"
      arguments[2]: Identifier[508,509] name="I"
      arguments[3]: Identifier[511,513] name="as"
      arguments[4]: Identifier[515,519] name="type"
```

## prints {"typescript":true,"mode":"beautify"}: code

```
import type { A, B } from "./types";
import type Default from "./default";
import type * as Namespace from "./namespace";
import type Required = require("./required");
import { type C, d } from "./mixed";
import { e, type F } from "./mixed";
import { type G, type H } from "./only-types";
import I, { type J } from "./default-and-type";
import { type as } from "./named-type";
import { type as as K } from "./type-named-as";
import type from "./default-named-type";
import "./side-effect";
console.log(d, e, I, as, type);
```

## prints {"typescript":true,"mode":"minify"}: code

```
import type{A,B}from"./types";import type Default from"./default";import type*as Namespace from"./namespace";import type Required=require("./required");import{type C,d}from"./mixed";import{e,type F}from"./mixed";import{type G,type H}from"./only-types";import I,{type J}from"./default-and-type";import{type as}from"./named-type";import{type as as K}from"./type-named-as";import type from"./default-named-type";import"./side-effect";console.log(d,e,I,as,type);
```
