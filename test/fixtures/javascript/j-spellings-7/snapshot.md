## tokenizes: tokens

```
import[0,6] {[7,8] name[9,12] }[13,14] name[15,19] string[20,25|21,24]="foo" ;[25,26] import[27,33] string[34,39|35,38]="bar" ;[39,40] import[41,47] {[48,49] name[50,54] name[55,57] name[58,61] }[62,63] name[64,68] string[69,74|70,73]="foo" ;[74,75] import[76,82] name[83,86] ,[86,87] {[88,89] name[90,94] }[95,96] name[97,101] string[102,107|103,106]="lib" ;[107,108] import[109,115] *[116,117] name[118,120] name[121,124] name[125,129] string[130,135|131,134]="all" ;[135,136] import[137,143] {[144,145] name[146,150] }[151,152] name[153,157] string[158,164|159,163]="kept" ;[164,165] name[166,173] .[173,174] name[174,177] ([177,178] name[178,182] ,[182,183] name[184,188] )[188,189] ;[189,190] export[191,197] {[198,199] name[200,203] ,[203,204] name[205,208] name[209,211] name[212,216] ,[216,217] name[218,221] ,[221,222] name[223,226] name[227,229] name[230,239] }[240,241] ;[241,242] export[243,249] {[250,251] name[252,256] }[257,258] ;[258,259] end=260
```

## parses: tree

```
Program[0,260] sourceType="module"
  body[0]: ImportDeclaration[0,26]
    specifiers: ImportSpecifier[9,12]
      imported: Identifier[9,12] name="foo"
      local: Identifier[9,12] name="foo"
    source: Literal[20,25] value="foo" raw="\"foo\""
  body[1]: ImportDeclaration[27,40]
    source: Literal[34,39] value="bar" raw="\"bar\""
  body[2]: ImportDeclaration[41,75]
    specifiers: ImportSpecifier[50,61]
      imported: Identifier[50,54] name="foo2"
      local: Identifier[58,61] name="two"
    source: Literal[69,74] value="foo" raw="\"foo\""
  body[3]: ImportDeclaration[76,108]
    specifiers[0]: ImportDefaultSpecifier[83,86]
      local: Identifier[83,86] name="def"
    specifiers[1]: ImportSpecifier[90,94]
      imported: Identifier[90,94] name="used"
      local: Identifier[90,94] name="used"
    source: Literal[102,107] value="lib" raw="\"lib\""
  body[4]: ImportDeclaration[109,136]
    specifiers: ImportNamespaceSpecifier[116,124]
      local: Identifier[121,124] name="all"
    source: Literal[130,135] value="all" raw="\"all\""
  body[5]: ImportDeclaration[137,165]
    specifiers: ImportSpecifier[146,150]
      imported: Identifier[146,150] name="kept"
      local: Identifier[146,150] name="kept"
    source: Literal[158,164] value="kept" raw="\"kept\""
  body[6]: ExpressionStatement[166,190]
    expression: CallExpression[166,189]
      callee: MemberExpression[166,177]
        object: Identifier[166,173] name="console"
        property: Identifier[174,177] name="log"
      arguments[0]: Identifier[178,182] name="used"
      arguments[1]: Identifier[184,188] name="kept"
  body[7]: ExportNamedDeclaration[191,242]
    specifiers[0]: ExportSpecifier[200,203]
      local: Identifier[200,203] name="foo"
      exported: Identifier[200,203] name="foo"
    specifiers[1]: ExportSpecifier[205,216]
      local: Identifier[205,208] name="two"
      exported: Identifier[212,216] name="foo2"
    specifiers[2]: ExportSpecifier[218,221]
      local: Identifier[218,221] name="def"
      exported: Identifier[218,221] name="def"
    specifiers[3]: ExportSpecifier[223,239]
      local: Identifier[223,226] name="all"
      exported: Identifier[230,239] name="namespace"
  body[8]: ExportNamedDeclaration[243,259]
    specifiers: ExportSpecifier[252,256]
      local: Identifier[252,256] name="kept"
      exported: Identifier[252,256] name="kept"
```

## prints {"mode":"beautify"}: code

```
import { foo } from "foo";
import "bar";
import { foo2 as two } from "foo";
import def, { used } from "lib";
import * as all from "all";
import { kept } from "kept";
console.log(used, kept);
export { foo, two as foo2, def, all as namespace };
export { kept };
```

## prints {"mode":"minify"}: code

```
import{foo}from"foo";import"bar";import{foo2 as two}from"foo";import def,{used}from"lib";import*as all from"all";import{kept}from"kept";console.log(used,kept);export{foo,two as foo2,def,all as namespace};export{kept};
```

## prints {"mode":"minify","compress":{},"ecma":2020,"mangle":true,"module":true}: code

```
export{foo,foo2}from"foo";import"bar";import def,{used}from"lib";export*as namespace from"all";import{kept}from"kept";console.log(used,kept);export{def,kept};
```

## prints {"mode":"minify","compress":{},"ecma":2015,"mangle":true,"module":true}: code

```
export{foo,foo2}from"foo";import"bar";import def,{used}from"lib";import*as o from"all";import{kept}from"kept";console.log(used,kept);export{def,o as namespace,kept};
```

## prints {"mode":"copy"}: code

```
import { foo } from "foo";
import "bar";
import { foo2 as two } from "foo";
import def, { used } from "lib";
import * as all from "all";
import { kept } from "kept";
console.log(used, kept);
export { foo, two as foo2, def, all as namespace };
export { kept };

```
