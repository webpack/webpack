## tokenizes: tokens

```
import[0,6] {[7,8] name[9,10] comment[11,21|13,21|11,13]// comment[22,32|24,32|22,24]// comment[33,43|35,43|33,35]// name[44,46] name[47,48] }[48,49] name[50,54] string[55,57|56,56]="" ;[57,58] import[60,66] {[67,68] name[71,72] name[73,75] comment[76,86|78,86|76,78]// comment[89,99|91,99|89,91]// comment[102,112|104,112|102,104]// name[115,117] }[118,119] name[120,124] string[125,127|126,126]="" ;[127,128] import[130,136] {[137,138] name[141,142] name[143,145] comment[146,167|148,167|146,148]// comment[170,180|172,180|170,172]// name[183,185] }[186,187] name[188,192] string[193,195|194,194]="" ;[195,196] import[198,204] {[205,206] name[209,210] name[211,213] comment[214,246|216,246|214,216]// name[249,251] }[252,253] name[254,258] string[259,261|260,260]="" ;[261,262] import[264,270] {[271,272] comment[275,287|277,287|275,277]// name[290,293] ,[293,294] comment[295,307|297,307|295,297]// comment[310,325|312,323|310,312]/* name[326,329] ,[329,330] comment[333,340|335,340|333,335]// name[343,346] comment[347,362|349,360|347,349]/* comment[365,372|367,372|365,367]// comment[375,381|377,381|375,377]// }[382,383] name[384,388] string[389,399|390,398]="./module" ;[399,400] import[402,408] {[409,410] name[413,428] ,[428,429] name[432,444] ,[444,445] comment[448,468|450,466|448,450]/* name[471,487] ,[487,488] comment[491,510|493,508|491,493]/* }[511,512] name[513,517] string[518,527|519,526]="graphql" ;[527,528] import[530,536] name[537,538] ,[538,539] {[540,541] comment[544,554|546,554|544,546]// name[557,558] }[559,560] name[561,565] string[566,569|567,568]="z" ;[569,570] end=571
```

## parses: tree

```
Program[0,571] sourceType="module"
  body[0]: ImportDeclaration[0,58]
    specifiers: ImportSpecifier[9,48]
      imported: Identifier[9,10] name="a"
      local: Identifier[47,48] name="b"
    source: Literal[55,57] raw="\"\""
  body[1]: ImportDeclaration[60,128]
    specifiers: ImportSpecifier[71,117]
      imported: Identifier[71,72] name="a"
      local: Identifier[115,117] name="b1"
    source: Literal[125,127] raw="\"\""
  body[2]: ImportDeclaration[130,196]
    specifiers: ImportSpecifier[141,185]
      imported: Identifier[141,142] name="a"
      local: Identifier[183,185] name="b2"
    source: Literal[193,195] raw="\"\""
  body[3]: ImportDeclaration[198,262]
    specifiers: ImportSpecifier[209,251]
      imported: Identifier[209,210] name="a"
      local: Identifier[249,251] name="b3"
    source: Literal[259,261] raw="\"\""
  body[4]: ImportDeclaration[264,400]
    specifiers[0]: ImportSpecifier[290,293]
      imported: Identifier[290,293] name="FN1"
      local: Identifier[290,293] name="FN1"
    specifiers[1]: ImportSpecifier[326,329]
      imported: Identifier[326,329] name="FN2"
      local: Identifier[326,329] name="FN2"
    specifiers[2]: ImportSpecifier[343,346]
      imported: Identifier[343,346] name="FN4"
      local: Identifier[343,346] name="FN4"
    source: Literal[389,399] value="./module" raw="\"./module\""
  body[5]: ImportDeclaration[402,528]
    specifiers[0]: ImportSpecifier[413,428]
      imported: Identifier[413,428] name="ExecutionResult"
      local: Identifier[413,428] name="ExecutionResult"
    specifiers[1]: ImportSpecifier[432,444]
      imported: Identifier[432,444] name="DocumentNode"
      local: Identifier[432,444] name="DocumentNode"
    specifiers[2]: ImportSpecifier[471,487]
      imported: Identifier[471,487] name="SelectionSetNode"
      local: Identifier[471,487] name="SelectionSetNode"
    source: Literal[518,527] value="graphql" raw="'graphql'"
  body[6]: ImportDeclaration[530,570]
    specifiers[0]: ImportDefaultSpecifier[537,538]
      local: Identifier[537,538] name="x"
    specifiers[1]: ImportSpecifier[557,558]
      imported: Identifier[557,558] name="y"
      local: Identifier[557,558] name="y"
    source: Literal[566,569] value="z" raw="'z'"
```

## prints {"mode":"beautify"}: code

```
import { a as b } from "";

import { a as b1 } from "";

import { a as b2 } from "";

import { a as b3 } from "";

import { FN1, FN2, FN4 } from "./module";

import { ExecutionResult, DocumentNode, SelectionSetNode } from "graphql";

import x, { y } from "z";
```

## prints {"mode":"minify"}: code

```
import{a as b}from"";import{a as b1}from"";import{a as b2}from"";import{a as b3}from"";import{FN1,FN2,FN4}from"./module";import{ExecutionResult,DocumentNode,SelectionSetNode}from"graphql";import x,{y}from"z";
```

## prints {"mode":"copy"}: code

```
import { a //comment1
//comment2
//comment3
as b} from "";

import {
  a as //comment1
  //comment2
  //comment3
  b1
} from "";

import {
  a as //comment2 //comment1
  //comment3
  b2
} from "";

import {
  a as //comment3 //comment2 //comment1
  b3
} from "";

import {
  // comment 1
  FN1, // comment 2
  /* comment 3 */ FN2,
  // FN3,
  FN4 /* comment 4 */
  // FN4,
  // FN5
} from "./module";

import {
  ExecutionResult,
  DocumentNode,
  /* tslint:disable */
  SelectionSetNode,
  /* tslint:enable */
} from 'graphql';

import x, {
  // comment
  y
} from 'z';

```
