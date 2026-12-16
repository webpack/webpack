## tokenizes: tokens

```
import[0,6] {[7,8] name[9,14] }[15,16] name[17,21] string[22,45|23,44]="rxjs/observable/range" ;[45,46] import[47,53] {[54,55] name[56,59] ,[59,60] name[61,67] ,[67,68] name[69,73] }[74,75] name[76,80] string[81,97|82,96]="rxjs/operators" ;[97,98] const[100,105] name[106,113] =[114,115] name[116,121] ([121,122] num[122,123] ,[123,124] num[125,127] )[127,128] ;[128,129] name[131,138] .[138,139] name[139,143] ([143,144] name[147,153] ([153,154] name[154,155] =>[156,158] name[159,160] %[161,162] num[163,164] ==/!=/===/!==[165,168] num[169,170] )[170,171] ,[171,172] name[175,178] ([178,179] name[179,180] =>[181,183] name[184,185] +/-[186,187] name[188,189] )[189,190] ,[190,191] name[194,198] ([198,199] ([199,200] name[200,203] ,[203,204] name[205,206] )[206,207] =>[208,210] name[211,214] +/-[215,216] name[217,218] ,[218,219] num[220,221] )[221,222] )[223,224] .[225,226] name[226,235] ([235,236] name[236,237] =>[238,240] name[241,248] .[248,249] name[249,252] ([252,253] name[253,254] )[254,255] )[255,256] end=257
```

## parses: tree

```
Program[0,257] sourceType="module"
  body[0]: ImportDeclaration[0,46]
    specifiers: ImportSpecifier[9,14]
      imported: Identifier[9,14] name="range"
      local: Identifier[9,14] name="range"
    source: Literal[22,45] value="rxjs/observable/range" raw="'rxjs/observable/range'"
  body[1]: ImportDeclaration[47,98]
    specifiers[0]: ImportSpecifier[56,59]
      imported: Identifier[56,59] name="map"
      local: Identifier[56,59] name="map"
    specifiers[1]: ImportSpecifier[61,67]
      imported: Identifier[61,67] name="filter"
      local: Identifier[61,67] name="filter"
    specifiers[2]: ImportSpecifier[69,73]
      imported: Identifier[69,73] name="scan"
      local: Identifier[69,73] name="scan"
    source: Literal[81,97] value="rxjs/operators" raw="'rxjs/operators'"
  body[2]: VariableDeclaration[100,129] kind="const"
    declarations: VariableDeclarator[106,128]
      id: Identifier[106,113] name="source$"
      init: CallExpression[116,128]
        callee: Identifier[116,121] name="range"
        arguments[0]: Literal[122,123] value=0 raw="0"
        arguments[1]: Literal[125,127] value=10 raw="10"
  body[3]: ExpressionStatement[131,256]
    expression: CallExpression[131,256]
      callee: MemberExpression[131,235]
        object: CallExpression[131,224]
          callee: MemberExpression[131,143]
            object: Identifier[131,138] name="source$"
            property: Identifier[139,143] name="pipe"
          arguments[0]: CallExpression[147,171]
            callee: Identifier[147,153] name="filter"
            arguments: ArrowFunctionExpression[154,170] expression
              params: Identifier[154,155] name="x"
              body: BinaryExpression[159,170] operator="==="
                left: BinaryExpression[159,164] operator="%"
                  left: Identifier[159,160] name="x"
                  right: Literal[163,164] value=2 raw="2"
                right: Literal[169,170] value=0 raw="0"
          arguments[1]: CallExpression[175,190]
            callee: Identifier[175,178] name="map"
            arguments: ArrowFunctionExpression[179,189] expression
              params: Identifier[179,180] name="x"
              body: BinaryExpression[184,189] operator="+"
                left: Identifier[184,185] name="x"
                right: Identifier[188,189] name="x"
          arguments[2]: CallExpression[194,222]
            callee: Identifier[194,198] name="scan"
            arguments[0]: ArrowFunctionExpression[199,218] expression
              params[0]: Identifier[200,203] name="acc"
              params[1]: Identifier[205,206] name="x"
              body: BinaryExpression[211,218] operator="+"
                left: Identifier[211,214] name="acc"
                right: Identifier[217,218] name="x"
            arguments[1]: Literal[220,221] value=0 raw="0"
        property: Identifier[226,235] name="subscribe"
      arguments: ArrowFunctionExpression[236,255] expression
        params: Identifier[236,237] name="x"
        body: CallExpression[241,255]
          callee: MemberExpression[241,252]
            object: Identifier[241,248] name="console"
            property: Identifier[249,252] name="log"
          arguments: Identifier[253,254] name="x"
```

## prints {"mode":"beautify"}: code

```
import { range } from "rxjs/observable/range";
import { map, filter, scan } from "rxjs/operators";

const source$ = range(0, 10);

source$.pipe(
  filter((x) => x % 2 === 0),
  map((x) => x + x),
  scan((acc, x) => acc + x, 0)
)
  .subscribe((x) => console.log(x));
```

## prints {"mode":"minify"}: code

```
import{range}from"rxjs/observable/range";import{map,filter,scan}from"rxjs/operators";const source$=range(0,10);source$.pipe(filter(x=>x%2===0),map(x=>x+x),scan((acc,x)=>acc+x,0)).subscribe(x=>console.log(x));
```

## prints {"mode":"copy"}: code

```
import { range } from 'rxjs/observable/range';
import { map, filter, scan } from 'rxjs/operators';

const source$ = range(0, 10);

source$.pipe(
  filter(x => x % 2 === 0),
  map(x => x + x),
  scan((acc, x) => acc + x, 0)
)
.subscribe(x => console.log(x))

```
