## tokenizes: tokens

```
import[0,6] {[7,8] name[9,14] }[15,16] name[17,21] string[22,30|23,29]="./a.js" ;[30,31] import[32,38] {[39,40] name[41,47] name[48,50] name[51,58] }[59,60] name[61,65] string[66,74|67,73]="./a.js" ;[74,75] import[76,82] name[83,87] name[88,92] string[93,101|94,100]="./b.js" ;[101,102] import[103,109] name[110,115] name[116,120] string[121,129|122,128]="./b.js" ;[129,130] import[131,137] {[138,139] name[140,145] }[146,147] name[148,152] string[153,161|154,160]="./b.js" ;[161,162] import[163,169] *[170,171] name[172,174] name[175,180] name[181,185] string[186,194|187,193]="./c.js" ;[194,195] import[196,202] name[203,208] name[209,213] string[214,222|215,221]="./c.js" ;[222,223] import[224,230] {[231,232] name[233,239] }[240,241] name[242,246] string[247,255|248,254]="./c.js" ;[255,256] import[257,263] {[264,265] name[266,272] }[273,274] name[275,279] string[280,288|281,287]="./a.js" ;[288,289] import[290,296] name[297,301] name[302,306] string[307,317|308,316]="./d.json" with[318,322] {[323,324] name[325,329] :[329,330] string[331,337|332,336]="json" }[338,339] ;[339,340] import[341,347] {[348,349] name[350,354] }[355,356] name[357,361] string[362,372|363,371]="./d.json" ;[372,373] name[374,381] .[381,382] name[382,385] ([385,386] name[386,391] ,[391,392] name[393,400] ,[400,401] name[402,406] ,[406,407] name[408,413] ,[413,414] name[415,420] ,[420,421] name[422,427] ,[427,428] name[429,434] ,[434,435] name[436,442] ,[442,443] name[444,448] ,[448,449] name[450,454] )[454,455] ;[455,456] end=457
```

## parses: tree

```
Program[0,457] sourceType="module"
  body[0]: ImportDeclaration[0,31]
    specifiers: ImportSpecifier[9,14]
      imported: Identifier[9,14] name="first"
      local: Identifier[9,14] name="first"
    source: Literal[22,30] value="./a.js" raw="\"./a.js\""
  body[1]: ImportDeclaration[32,75]
    specifiers: ImportSpecifier[41,58]
      imported: Identifier[41,47] name="second"
      local: Identifier[51,58] name="renamed"
    source: Literal[66,74] value="./a.js" raw="\"./a.js\""
  body[2]: ImportDeclaration[76,102]
    specifiers: ImportDefaultSpecifier[83,87]
      local: Identifier[83,87] name="base"
    source: Literal[93,101] value="./b.js" raw="\"./b.js\""
  body[3]: ImportDeclaration[103,130]
    specifiers: ImportDefaultSpecifier[110,115]
      local: Identifier[110,115] name="other"
    source: Literal[121,129] value="./b.js" raw="\"./b.js\""
  body[4]: ImportDeclaration[131,162]
    specifiers: ImportSpecifier[140,145]
      imported: Identifier[140,145] name="named"
      local: Identifier[140,145] name="named"
    source: Literal[153,161] value="./b.js" raw="\"./b.js\""
  body[5]: ImportDeclaration[163,195]
    specifiers: ImportNamespaceSpecifier[170,180]
      local: Identifier[175,180] name="space"
    source: Literal[186,194] value="./c.js" raw="\"./c.js\""
  body[6]: ImportDeclaration[196,223]
    specifiers: ImportDefaultSpecifier[203,208]
      local: Identifier[203,208] name="shown"
    source: Literal[214,222] value="./c.js" raw="\"./c.js\""
  body[7]: ImportDeclaration[224,256]
    specifiers: ImportSpecifier[233,239]
      imported: Identifier[233,239] name="listed"
      local: Identifier[233,239] name="listed"
    source: Literal[247,255] value="./c.js" raw="\"./c.js\""
  body[8]: ImportDeclaration[257,289]
    specifiers: ImportSpecifier[266,272]
      imported: Identifier[266,272] name="unread"
      local: Identifier[266,272] name="unread"
    source: Literal[280,288] value="./a.js" raw="\"./a.js\""
  body[9]: ImportDeclaration[290,340]
    specifiers: ImportDefaultSpecifier[297,301]
      local: Identifier[297,301] name="json"
    source: Literal[307,317] value="./d.json" raw="\"./d.json\""
    attributes: ImportAttribute[325,337]
      key: Identifier[325,329] name="type"
      value: Literal[331,337] value="json" raw="\"json\""
  body[10]: ImportDeclaration[341,373]
    specifiers: ImportSpecifier[350,354]
      imported: Identifier[350,354] name="more"
      local: Identifier[350,354] name="more"
    source: Literal[362,372] value="./d.json" raw="\"./d.json\""
  body[11]: ExpressionStatement[374,456]
    expression: CallExpression[374,455]
      callee: MemberExpression[374,385]
        object: Identifier[374,381] name="console"
        property: Identifier[382,385] name="log"
      arguments[0]: Identifier[386,391] name="first"
      arguments[1]: Identifier[393,400] name="renamed"
      arguments[2]: Identifier[402,406] name="base"
      arguments[3]: Identifier[408,413] name="other"
      arguments[4]: Identifier[415,420] name="named"
      arguments[5]: Identifier[422,427] name="space"
      arguments[6]: Identifier[429,434] name="shown"
      arguments[7]: Identifier[436,442] name="listed"
      arguments[8]: Identifier[444,448] name="json"
      arguments[9]: Identifier[450,454] name="more"
```

## prints {"mode":"beautify"}: code

```
import { first } from "./a.js";
import { second as renamed } from "./a.js";
import base from "./b.js";
import other from "./b.js";
import { named } from "./b.js";
import * as space from "./c.js";
import shown from "./c.js";
import { listed } from "./c.js";
import { unread } from "./a.js";
import json from "./d.json" with { type: "json" };
import { more } from "./d.json";
console.log(
  first,
  renamed,
  base,
  other,
  named,
  space,
  shown,
  listed,
  json,
  more
);
```

## prints {"mode":"minify"}: code

```
import{first}from"./a.js";import{second as renamed}from"./a.js";import base from"./b.js";import other from"./b.js";import{named}from"./b.js";import*as space from"./c.js";import shown from"./c.js";import{listed}from"./c.js";import{unread}from"./a.js";import json from"./d.json"with{type:"json"};import{more}from"./d.json";console.log(first,renamed,base,other,named,space,shown,listed,json,more);
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":true}: code

```
import{first,second as renamed}from"./a.js";import base,{default as other,named}from"./b.js";import shown,*as space from"./c.js";import{listed}from"./c.js";import json from"./d.json"with{type:"json"};import{more}from"./d.json";console.log(first,renamed,base,other,named,space,shown,listed,json,more);
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true}: code

```
import{first as e,second as t}from"./a.js";import n,{default as r,named as i}from"./b.js";import s,*as o from"./c.js";import{listed as a}from"./c.js";import l from"./d.json"with{type:"json"};import{more}from"./d.json";console.log(e,t,n,r,i,o,s,a,l,more);
```

## prints {"mode":"copy"}: code

```
import { first } from "./a.js";
import { second as renamed } from "./a.js";
import base from "./b.js";
import other from "./b.js";
import { named } from "./b.js";
import * as space from "./c.js";
import shown from "./c.js";
import { listed } from "./c.js";
import { unread } from "./a.js";
import json from "./d.json" with { type: "json" };
import { more } from "./d.json";
console.log(first, renamed, base, other, named, space, shown, listed, json, more);

```
