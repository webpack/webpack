## tokenizes: tokens

```
comment[0,8|2,8|0,2]// import[10,16] {[17,18] name[19,31] }[32,33] name[34,38] string[39,58|40,57]="react-native-maps" ;[58,59] comment[60,76|62,74|60,62]/* comment[77,94|79,92|77,79]/* comment[95,112|97,110|95,97]/* comment[113,133|115,131|113,115]/* import[134,140] *[141,142] name[143,145] name[146,148] name[149,153] string[154,166|155,165]="typescript" ;[166,167] name[169,170] ;[170,171] comment[172,179|174,177|172,174]/* comment[180,187|182,185|180,182]/* name[189,190] name[192,193] ;[193,194] comment[195,200|197,198|195,197]/* comment[200,205|202,203|200,202]/* name[206,207] ;[207,208] end=209
```

## parses: tree

```
Program[0,209] sourceType="module"
  body[0]: ImportDeclaration[10,59]
    specifiers: ImportSpecifier[19,31]
      imported: Identifier[19,31] name="MapViewProps"
      local: Identifier[19,31] name="MapViewProps"
    source: Literal[39,58] value="react-native-maps" raw="'react-native-maps'"
  body[1]: ImportDeclaration[134,167]
    specifiers: ImportNamespaceSpecifier[141,148]
      local: Identifier[146,148] name="ts"
    source: Literal[154,166] value="typescript" raw="'typescript'"
  body[2]: ExpressionStatement[169,171]
    expression: Identifier[169,170] name="x"
  body[3]: ExpressionStatement[189,190]
    expression: Identifier[189,190] name="y"
  body[4]: ExpressionStatement[192,194]
    expression: Identifier[192,193] name="x"
  body[5]: ExpressionStatement[206,208]
    expression: Identifier[206,207] name="y"
```

## prints {"mode":"beautify"}: code

```
import { MapViewProps } from "react-native-maps";
import * as ts from "typescript";

x;
y;

x;
y;
```

## prints {"mode":"minify"}: code

```
import{MapViewProps}from"react-native-maps";import*as ts from"typescript";x;y;x;y;
```

## prints {"mode":"copy"}: code

```
// #8323

import { MapViewProps } from 'react-native-maps'; /*
comment 14
*/ /* comment1
10
*/ /*/ comment 13 */
/*
 comment 9
 ****/
import * as ts from 'typescript';

x; /*
1 */ /* 2 */

y

x; /*1*//*2*/
y;

```
