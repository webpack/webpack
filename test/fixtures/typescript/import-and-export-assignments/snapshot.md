## blanks: errors

```
error[0,6]:unsupported-typescript-syntax
```

## writes TypeScript's nodes: tree

```
Program[0,606] sourceType="module"
  body[0]: TSImportEqualsDeclaration[0,26] importKind="value"
    id: Identifier[7,9] name="fs"
    moduleReference: TSExternalModuleReference[12,25]
      expression: Literal[20,24] value="fs" raw="\"fs\""
  body[1]: TSImportEqualsDeclaration[27,67] importKind="type"
    id: Identifier[39,47] name="TypeOnly"
    moduleReference: TSExternalModuleReference[50,66]
      expression: Literal[58,65] value="types" raw="\"types\""
  body[2]: TSImportEqualsDeclaration[68,94] importKind="value"
    id: Identifier[75,79] name="path"
    moduleReference: TSQualifiedName[82,93]
      left: Identifier[82,88] name="NodeJS"
      right: Identifier[89,93] name="path"
  body[3]: ExportNamedDeclaration[95,130] exportKind="value"
    declaration: TSImportEqualsDeclaration[102,130] importKind="value"
      id: Identifier[109,112] name="url"
      moduleReference: TSExternalModuleReference[115,129]
        expression: Literal[123,128] value="url" raw="\"url\""
  body[4]: ExportNamedDeclaration[131,175] exportKind="value"
    declaration: TSImportEqualsDeclaration[138,175] importKind="type"
      id: Identifier[150,155] name="kinds"
      moduleReference: TSExternalModuleReference[158,174]
        expression: Literal[166,173] value="kinds" raw="\"kinds\""
  body[5]: ImportDeclaration[176,205] importKind="type"
    specifiers: ImportDefaultSpecifier[188,195]
      local: Identifier[188,195] name="Default"
    source: Literal[201,204] value="a" raw="\"a\""
  body[6]: ImportDeclaration[206,255] importKind="type"
    specifiers[0]: ImportSpecifier[220,225] importKind="value"
      imported: Identifier[220,225] name="Named"
      local: Identifier[220,225] name="Named"
    specifiers[1]: ImportSpecifier[227,243] importKind="value"
      imported: Identifier[227,232] name="Other"
      local: Identifier[236,243] name="Renamed"
    source: Literal[251,254] value="a" raw="\"a\""
  body[7]: ImportDeclaration[256,288] importKind="type"
    specifiers: ImportNamespaceSpecifier[268,278]
      local: Identifier[273,278] name="Space"
    source: Literal[284,287] value="a" raw="\"a\""
  body[8]: ImportDeclaration[289,310] importKind="value"
    specifiers: ImportDefaultSpecifier[296,300]
      local: Identifier[296,300] name="type"
    source: Literal[306,309] value="a" raw="\"a\""
  body[9]: ImportDeclaration[311,393] importKind="value"
    specifiers[0]: ImportSpecifier[320,326] importKind="type"
      imported: Identifier[325,326] name="A"
      local: Identifier[325,326] name="A"
    specifiers[1]: ImportSpecifier[328,339] importKind="type"
      imported: Identifier[333,334] name="B"
      local: Identifier[338,339] name="C"
    specifiers[2]: ImportSpecifier[341,348] importKind="type"
      imported: Identifier[346,348] name="as"
      local: Identifier[346,348] name="as"
    specifiers[3]: ImportSpecifier[350,362] importKind="type"
      imported: Identifier[355,357] name="as"
      local: Identifier[361,362] name="D"
    specifiers[4]: ImportSpecifier[364,369] importKind="value"
      imported: Identifier[364,369] name="value"
      local: Identifier[364,369] name="value"
    specifiers[5]: ImportSpecifier[371,381] importKind="value"
      imported: Identifier[371,375] name="type"
      local: Identifier[379,381] name="as"
    source: Literal[389,392] value="a" raw="\"a\""
  body[10]: ImportDeclaration[394,427] importKind="value"
    specifiers[0]: ImportDefaultSpecifier[401,405]
      local: Identifier[401,405] name="Main"
    specifiers[1]: ImportSpecifier[409,415] importKind="type"
      imported: Identifier[414,415] name="E"
      local: Identifier[414,415] name="E"
    source: Literal[423,426] value="a" raw="\"a\""
  body[11]: ExportNamedDeclaration[428,454] exportKind="type"
    specifiers[0]: ExportSpecifier[442,443] exportKind="value"
      local: Identifier[442,443] name="A"
      exported: Identifier[442,443] name="A"
    specifiers[1]: ExportSpecifier[445,451] exportKind="value"
      local: Identifier[445,446] name="C"
      exported: Identifier[450,451] name="F"
  body[12]: ExportAllDeclaration[455,478] exportKind="type"
    source: Literal[474,477] value="a" raw="\"a\""
  body[13]: ExportAllDeclaration[479,511] exportKind="type"
    exported: Identifier[496,501] name="types"
    source: Literal[507,510] value="a" raw="\"a\""
  body[14]: ExportNamedDeclaration[512,545] exportKind="value"
    specifiers[0]: ExportSpecifier[521,527] exportKind="type"
      local: Identifier[526,527] name="D"
      exported: Identifier[526,527] name="D"
    specifiers[1]: ExportSpecifier[529,542] exportKind="value"
      local: Identifier[529,534] name="value"
      exported: Identifier[538,542] name="type"
  body[15]: ExportAllDeclaration[546,564] exportKind="value"
    source: Literal[560,563] value="a" raw="\"a\""
  body[16]: TSNamespaceExportDeclaration[565,592]
    id: Identifier[585,591] name="Global"
  body[17]: TSExportAssignment[593,605]
    expression: Identifier[602,604] name="fs"
```

## prints {"typescript":true,"mode":"beautify"}: code

```
import fs = require("fs");
import type TypeOnly = require("types");
import path = NodeJS.path;
export import url = require("url");
export import type kinds = require("kinds");
import type Default from "a";
import type { Named, Other as Renamed } from "a";
import type * as Space from "a";
import type from "a";
import {
  type A,
  type B as C,
  type as,
  type as as D,
  value,
  type as as
} from "a";
import Main, { type E } from "a";
export type { A, C as F };
export type * from "a";
export type * as types from "a";
export { type D, value as type };
export * from "a";
export as namespace Global;
export = fs;
```

## prints {"typescript":true,"mode":"minify"}: code

```
import fs=require("fs");import type TypeOnly=require("types");import path=NodeJS.path;export import url=require("url");export import type kinds=require("kinds");import type Default from"a";import type{Named,Other as Renamed}from"a";import type*as Space from"a";import type from"a";import{type A,type B as C,type as,type as as D,value,type as as}from"a";import Main,{type E}from"a";export type{A,C as F};export type*from"a";export type*as types from"a";export{type D,value as type};export*from"a";export as namespace Global;export=fs;
```
