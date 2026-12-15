## tokenizes: tokens

```
import[0,6] *[7,8] name[9,11] name[12,14] name[15,19] string[20,23|21,22]="m" ;[23,24] import[25,31] {[32,33] default[34,41] name[42,44] name[45,46] ,[46,47] string[48,57|49,56]="default" name[58,60] name[61,62] }[63,64] name[65,69] string[70,73|71,72]="m" ;[73,74] import[75,81] name[82,83] name[84,88] string[89,92|90,91]="m" ;[92,93] import[94,100] {[101,102] name[103,108] }[109,110] name[111,115] string[116,119|117,118]="m" ;[119,120] import[121,127] *[128,129] name[130,132] name[133,138] name[139,143] string[144,147|145,146]="m" ;[147,148] import[149,155] name[156,157] name[158,162] string[163,166|164,165]="m" ;[166,167] name[168,175] .[175,176] name[176,179] ([179,180] name[180,182] ,[182,183] name[184,185] ,[185,186] name[187,188] ,[188,189] name[190,191] ,[191,192] name[193,198] ,[198,199] name[200,205] ,[205,206] name[207,208] )[208,209] ;[209,210] import[211,217] name[218,223] ,[223,224] *[225,226] name[227,229] name[230,234] name[235,239] string[240,243|241,242]="n" ;[243,244] import[245,251] string[252,255|253,254]="n" ;[255,256] import[257,263] name[264,268] name[269,273] string[274,277|275,276]="n" ;[277,278] name[279,286] .[286,287] name[287,290] ([290,291] name[291,296] ,[296,297] name[298,302] ,[302,303] name[304,308] )[308,309] ;[309,310] import[311,317] string[318,321|319,320]="p" ;[321,322] import[323,329] *[330,331] name[332,334] name[335,340] name[341,345] string[346,349|347,348]="p" ;[349,350] import[351,357] name[358,362] name[363,367] string[368,371|369,370]="q" ;[371,372] import[373,379] *[380,381] name[382,384] name[385,390] name[391,395] string[396,399|397,398]="q" ;[399,400] import[401,407] *[408,409] name[410,412] name[413,417] name[418,422] string[423,426|424,425]="r" ;[426,427] import[428,434] string[435,438|436,437]="r" ;[438,439] name[440,447] .[447,448] name[448,451] ([451,452] name[452,457] ,[457,458] name[459,463] ,[463,464] name[465,470] ,[470,471] name[472,476] )[476,477] ;[477,478] end=479
```

## parses: tree

```
Program[0,479] sourceType="module"
  body[0]: ImportDeclaration[0,24]
    specifiers: ImportNamespaceSpecifier[7,14]
      local: Identifier[12,14] name="ns"
    source: Literal[20,23] value="m" raw="\"m\""
  body[1]: ImportDeclaration[25,74]
    specifiers[0]: ImportSpecifier[34,46]
      imported: Identifier[34,41] name="default"
      local: Identifier[45,46] name="a"
    specifiers[1]: ImportSpecifier[48,62]
      imported: Literal[48,57] value="default" raw="\"default\""
      local: Identifier[61,62] name="b"
    source: Literal[70,73] value="m" raw="\"m\""
  body[2]: ImportDeclaration[75,93]
    specifiers: ImportDefaultSpecifier[82,83]
      local: Identifier[82,83] name="c"
    source: Literal[89,92] value="m" raw="\"m\""
  body[3]: ImportDeclaration[94,120]
    specifiers: ImportSpecifier[103,108]
      imported: Identifier[103,108] name="value"
      local: Identifier[103,108] name="value"
    source: Literal[116,119] value="m" raw="\"m\""
  body[4]: ImportDeclaration[121,148]
    specifiers: ImportNamespaceSpecifier[128,138]
      local: Identifier[133,138] name="other"
    source: Literal[144,147] value="m" raw="\"m\""
  body[5]: ImportDeclaration[149,167]
    specifiers: ImportDefaultSpecifier[156,157]
      local: Identifier[156,157] name="d"
    source: Literal[163,166] value="m" raw="\"m\""
  body[6]: ExpressionStatement[168,210]
    expression: CallExpression[168,209]
      callee: MemberExpression[168,179]
        object: Identifier[168,175] name="console"
        property: Identifier[176,179] name="log"
      arguments[0]: Identifier[180,182] name="ns"
      arguments[1]: Identifier[184,185] name="a"
      arguments[2]: Identifier[187,188] name="b"
      arguments[3]: Identifier[190,191] name="c"
      arguments[4]: Identifier[193,198] name="value"
      arguments[5]: Identifier[200,205] name="other"
      arguments[6]: Identifier[207,208] name="d"
  body[7]: ImportDeclaration[211,244]
    specifiers[0]: ImportDefaultSpecifier[218,223]
      local: Identifier[218,223] name="first"
    specifiers[1]: ImportNamespaceSpecifier[225,234]
      local: Identifier[230,234] name="full"
    source: Literal[240,243] value="n" raw="\"n\""
  body[8]: ImportDeclaration[245,256]
    source: Literal[252,255] value="n" raw="\"n\""
  body[9]: ImportDeclaration[257,278]
    specifiers: ImportDefaultSpecifier[264,268]
      local: Identifier[264,268] name="last"
    source: Literal[274,277] value="n" raw="\"n\""
  body[10]: ExpressionStatement[279,310]
    expression: CallExpression[279,309]
      callee: MemberExpression[279,290]
        object: Identifier[279,286] name="console"
        property: Identifier[287,290] name="log"
      arguments[0]: Identifier[291,296] name="first"
      arguments[1]: Identifier[298,302] name="full"
      arguments[2]: Identifier[304,308] name="last"
  body[11]: ImportDeclaration[311,322]
    source: Literal[318,321] value="p" raw="\"p\""
  body[12]: ImportDeclaration[323,350]
    specifiers: ImportNamespaceSpecifier[330,340]
      local: Identifier[335,340] name="space"
    source: Literal[346,349] value="p" raw="\"p\""
  body[13]: ImportDeclaration[351,372]
    specifiers: ImportDefaultSpecifier[358,362]
      local: Identifier[358,362] name="word"
    source: Literal[368,371] value="q" raw="\"q\""
  body[14]: ImportDeclaration[373,400]
    specifiers: ImportNamespaceSpecifier[380,390]
      local: Identifier[385,390] name="words"
    source: Literal[396,399] value="q" raw="\"q\""
  body[15]: ImportDeclaration[401,427]
    specifiers: ImportNamespaceSpecifier[408,417]
      local: Identifier[413,417] name="late"
    source: Literal[423,426] value="r" raw="\"r\""
  body[16]: ImportDeclaration[428,439]
    source: Literal[435,438] value="r" raw="\"r\""
  body[17]: ExpressionStatement[440,478]
    expression: CallExpression[440,477]
      callee: MemberExpression[440,451]
        object: Identifier[440,447] name="console"
        property: Identifier[448,451] name="log"
      arguments[0]: Identifier[452,457] name="space"
      arguments[1]: Identifier[459,463] name="word"
      arguments[2]: Identifier[465,470] name="words"
      arguments[3]: Identifier[472,476] name="late"
```

## prints {"mode":"beautify"}: code

```
import * as ns from "m";
import { default as a, "default" as b } from "m";
import c from "m";
import { value } from "m";
import * as other from "m";
import d from "m";
console.log(ns, a, b, c, value, other, d);
import first, * as full from "n";
import "n";
import last from "n";
console.log(first, full, last);
import "p";
import * as space from "p";
import word from "q";
import * as words from "q";
import * as late from "r";
import "r";
console.log(space, word, words, late);
```

## prints {"mode":"minify"}: code

```
import*as ns from"m";import{default as a,"default"as b}from"m";import c from"m";import{value}from"m";import*as other from"m";import d from"m";console.log(ns,a,b,c,value,other,d);import first,*as full from"n";import"n";import last from"n";console.log(first,full,last);import"p";import*as space from"p";import word from"q";import*as words from"q";import*as late from"r";import"r";console.log(space,word,words,late);
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":true}: code

```
import c,*as ns from"m";import a,{default as b,value}from"m";import d,*as other from"m";console.log(ns,a,b,c,value,other,d);import first,*as full from"n";import last from"n";console.log(first,full,last);import*as space from"p";import word,*as words from"q";import*as late from"r";console.log(space,word,words,late);
```

## prints {"mode":"copy"}: code

```
import * as ns from "m";
import { default as a, "default" as b } from "m";
import c from "m";
import { value } from "m";
import * as other from "m";
import d from "m";
console.log(ns, a, b, c, value, other, d);
import first, * as full from "n";
import "n";
import last from "n";
console.log(first, full, last);
import "p";
import * as space from "p";
import word from "q";
import * as words from "q";
import * as late from "r";
import "r";
console.log(space, word, words, late);

```

## prints {"mode":"minify","compress":{"unused":false},"mangle":false,"module":true}: code

```
import c,*as ns from"m";import a,{default as b,value}from"m";import d,*as other from"m";console.log(ns,a,b,c,value,other,d);import first,*as full from"n";import last from"n";console.log(first,full,last);import*as space from"p";import word,*as words from"q";import*as late from"r";console.log(space,word,words,late);
```
