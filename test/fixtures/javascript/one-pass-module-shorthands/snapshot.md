## tokenizes: tokens

```
import[0,6] {[7,8] name[9,13] }[14,15] name[16,20] string[21,29|22,28]="./make" ;[29,30] const[31,36] name[37,42] =[43,44] name[45,49] ([49,50] num[50,51] )[51,52] ;[52,53] const[54,59] name[60,66] =[67,68] name[69,73] ([73,74] num[74,75] )[75,76] ;[76,77] export[78,84] function[85,93] name[94,98] ([98,99] name[99,104] )[104,105] {[106,107] return[109,115] {[116,117] name[118,123] :[123,124] name[125,130] ,[130,131] name[132,138] :[138,139] name[140,146] ,[146,147] name[148,153] :[153,154] name[155,160] ,[160,161] name[162,166] :[166,167] name[168,173] *[174,175] name[176,182] }[183,184] ;[184,185] }[186,187] export[188,194] const[195,200] name[201,206] =[207,208] {[209,210] name[211,215] :[215,216] name[217,221] ,[221,222] name[223,227] }[228,229] ;[229,230] end=231
```

## parses: tree

```
Program[0,231] sourceType="module"
  body[0]: ImportDeclaration[0,30]
    specifiers: ImportSpecifier[9,13]
      imported: Identifier[9,13] name="make"
      local: Identifier[9,13] name="make"
    source: Literal[21,29] value="./make" raw="\"./make\""
  body[1]: VariableDeclaration[31,53] kind="const"
    declarations: VariableDeclarator[37,52]
      id: Identifier[37,42] name="width"
      init: CallExpression[45,52]
        callee: Identifier[45,49] name="make"
        arguments: Literal[50,51] value=1 raw="1"
  body[2]: VariableDeclaration[54,77] kind="const"
    declarations: VariableDeclarator[60,76]
      id: Identifier[60,66] name="height"
      init: CallExpression[69,76]
        callee: Identifier[69,73] name="make"
        arguments: Literal[74,75] value=2 raw="2"
  body[3]: ExportNamedDeclaration[78,187]
    declaration: FunctionDeclaration[85,187]
      id: Identifier[94,98] name="size"
      params: Identifier[99,104] name="depth"
      body: BlockStatement[106,187]
        body: ReturnStatement[109,185]
          argument: ObjectExpression[116,184]
            properties[0]: Property[118,130] kind="init"
              key: Identifier[118,123] name="width"
              value: Identifier[125,130] name="width"
            properties[1]: Property[132,146] kind="init"
              key: Identifier[132,138] name="height"
              value: Identifier[140,146] name="height"
            properties[2]: Property[148,160] kind="init"
              key: Identifier[148,153] name="depth"
              value: Identifier[155,160] name="depth"
            properties[3]: Property[162,182] kind="init"
              key: Identifier[162,166] name="area"
              value: BinaryExpression[168,182] operator="*"
                left: Identifier[168,173] name="width"
                right: Identifier[176,182] name="height"
  body[4]: ExportNamedDeclaration[188,230]
    declaration: VariableDeclaration[195,230] kind="const"
      declarations: VariableDeclarator[201,229]
        id: Identifier[201,206] name="named"
        init: ObjectExpression[209,229]
          properties[0]: Property[211,221] kind="init"
            key: Identifier[211,215] name="make"
            value: Identifier[217,221] name="make"
          properties[1]: Property[223,227] shorthand kind="init"
            key: Identifier[223,227] name="size"
            value: Identifier[223,227] name="size"
```

## prints {"mode":"beautify"}: code

```
import { make } from "./make";
const width = make(1);
const height = make(2);
export function size(depth) {
  return { width: width, height: height, depth: depth, area: width * height };
}
export const named = { make: make, size: size };
```

## prints {"mode":"minify"}: code

```
import{make}from"./make";const width=make(1);const height=make(2);export function size(depth){return{width:width,height:height,depth:depth,area:width*height}}export const named={make:make,size:size};
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":true}: code

```
import{make}from"./make";let width=make(1),height=make(2);export function size(depth){return{width,height,depth,area:width*height}}export const named={make,size};
```

## prints {"mode":"minify","compress":{},"mangle":{"toplevel":true},"module":true}: code

```
import{make as e}from"./make";let t=e(1),h=e(2);export function size(e){return{width:t,height:h,depth:e,area:t*h}}export const named={make:e,size};
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":true,"format":{"shorthand":false}}: code

```
import{make}from"./make";let width=make(1),height=make(2);export function size(depth){return{width:width,height:height,depth:depth,area:width*height}}export const named={make:make,size:size};
```

## prints {"mode":"copy"}: code

```
import { make } from "./make";
const width = make(1);
const height = make(2);
export function size(depth) {
	return { width: width, height: height, depth: depth, area: width * height };
}
export const named = { make: make, size };

```
