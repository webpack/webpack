## tokenizes: tokens

```
import[0,6] name[7,8] name[9,13] string[14,17|15,16]="a" ;[17,18] import[19,25] *[26,27] name[28,30] name[31,32] name[33,37] string[38,41|39,40]="b" ;[41,42] import[43,49] {[50,51] name[52,53] ,[53,54] name[55,56] name[57,59] name[60,61] ,[61,62] string[63,66|64,65]="f" name[67,69] name[70,71] }[72,73] name[74,78] string[79,82|80,81]="c" ;[82,83] import[84,90] string[91,94|92,93]="d" ;[94,95] import[96,102] name[103,104] ,[104,105] {[106,107] name[108,109] }[110,111] name[112,116] string[117,120|118,119]="e" ;[120,121] import[122,128] name[129,130] ,[130,131] *[132,133] name[134,136] name[137,138] name[139,143] string[144,147|145,146]="f" ;[147,148] end=148
```

## parses: tree

```
Program[0,148] sourceType="module"
  body[0]: ImportDeclaration[0,18]
    specifiers: ImportDefaultSpecifier[7,8]
      local: Identifier[7,8] name="a"
    source: Literal[14,17] value="a" raw="'a'"
  body[1]: ImportDeclaration[19,42]
    specifiers: ImportNamespaceSpecifier[26,32]
      local: Identifier[31,32] name="b"
    source: Literal[38,41] value="b" raw="'b'"
  body[2]: ImportDeclaration[43,83]
    specifiers[0]: ImportSpecifier[52,53]
      imported: Identifier[52,53] name="c"
      local: Identifier[52,53] name="c"
    specifiers[1]: ImportSpecifier[55,61]
      imported: Identifier[55,56] name="d"
      local: Identifier[60,61] name="e"
    specifiers[2]: ImportSpecifier[63,71]
      imported: Literal[63,66] value="f" raw="'f'"
      local: Identifier[70,71] name="g"
    source: Literal[79,82] value="c" raw="'c'"
  body[3]: ImportDeclaration[84,95]
    source: Literal[91,94] value="d" raw="'d'"
  body[4]: ImportDeclaration[96,121]
    specifiers[0]: ImportDefaultSpecifier[103,104]
      local: Identifier[103,104] name="h"
    specifiers[1]: ImportSpecifier[108,109]
      imported: Identifier[108,109] name="i"
      local: Identifier[108,109] name="i"
    source: Literal[117,120] value="e" raw="'e'"
  body[5]: ImportDeclaration[122,148]
    specifiers[0]: ImportDefaultSpecifier[129,130]
      local: Identifier[129,130] name="j"
    specifiers[1]: ImportNamespaceSpecifier[132,138]
      local: Identifier[137,138] name="k"
    source: Literal[144,147] value="f" raw="'f'"
```

## prints {"mode":"beautify"}: code

```
import a from "a";
import * as b from "b";
import { c, d as e, "f" as g } from "c";
import "d";
import h, { i } from "e";
import j, * as k from "f";
```

## prints {"mode":"minify"}: code

```
import a from"a";import*as b from"b";import{c,d as e,"f"as g}from"c";import"d";import h,{i}from"e";import j,*as k from"f";
```

## prints {"mode":"copy"}: code

```
import a from 'a'; import * as b from 'b'; import { c, d as e, 'f' as g } from 'c'; import 'd'; import h, { i } from 'e'; import j, * as k from 'f';
```
