## tokenizes: tokens

```
import[0,6] {[7,8] name[9,18] }[19,20] name[21,25] string[26,34|27,33]="lodash" ;[34,35] const[37,42] name[43,46] =[47,48] name[49,58] ([58,59] name[62,63] =>[64,66] name[67,68] +/-[69,70] num[71,72] ,[72,73] name[76,77] =>[78,80] name[81,82] *[83,84] num[85,86] ,[86,87] name[90,91] =>[92,94] name[95,96] +/-[97,98] num[99,100] ,[100,101] )[102,103] ;[103,104] name[106,109] ([109,110] num[110,111] )[111,112] ;[112,113] import[115,121] *[122,123] name[124,126] name[127,128] name[129,133] string[134,142|135,141]="lodash" ;[142,143] const[145,150] name[151,154] =[155,156] name[157,158] .[158,159] name[159,168] ([168,169] name[172,173] =>[174,176] name[177,178] +/-[179,180] num[181,182] ,[182,183] name[186,187] =>[188,190] name[191,192] *[193,194] num[195,196] ,[196,197] name[200,201] =>[202,204] name[205,206] +/-[207,208] num[209,210] ,[210,211] )[212,213] ;[213,214] name[216,219] ([219,220] num[220,221] )[221,222] ;[222,223] end=224
```

## parses: tree

```
Program[0,224] sourceType="module"
  body[0]: ImportDeclaration[0,35]
    specifiers: ImportSpecifier[9,18]
      imported: Identifier[9,18] name="flowRight"
      local: Identifier[9,18] name="flowRight"
    source: Literal[26,34] value="lodash" raw="\"lodash\""
  body[1]: VariableDeclaration[37,104] kind="const"
    declarations: VariableDeclarator[43,103]
      id: Identifier[43,46] name="foo"
      init: CallExpression[49,103]
        callee: Identifier[49,58] name="flowRight"
        arguments[0]: ArrowFunctionExpression[62,72] expression
          params: Identifier[62,63] name="x"
          body: BinaryExpression[67,72] operator="+"
            left: Identifier[67,68] name="x"
            right: Literal[71,72] value=1 raw="1"
        arguments[1]: ArrowFunctionExpression[76,86] expression
          params: Identifier[76,77] name="x"
          body: BinaryExpression[81,86] operator="*"
            left: Identifier[81,82] name="x"
            right: Literal[85,86] value=3 raw="3"
        arguments[2]: ArrowFunctionExpression[90,100] expression
          params: Identifier[90,91] name="x"
          body: BinaryExpression[95,100] operator="-"
            left: Identifier[95,96] name="x"
            right: Literal[99,100] value=6 raw="6"
  body[2]: ExpressionStatement[106,113]
    expression: CallExpression[106,112]
      callee: Identifier[106,109] name="foo"
      arguments: Literal[110,111] value=6 raw="6"
  body[3]: ImportDeclaration[115,143]
    specifiers: ImportNamespaceSpecifier[122,128]
      local: Identifier[127,128] name="_"
    source: Literal[134,142] value="lodash" raw="\"lodash\""
  body[4]: VariableDeclaration[145,214] kind="const"
    declarations: VariableDeclarator[151,213]
      id: Identifier[151,154] name="bar"
      init: CallExpression[157,213]
        callee: MemberExpression[157,168]
          object: Identifier[157,158] name="_"
          property: Identifier[159,168] name="flowRight"
        arguments[0]: ArrowFunctionExpression[172,182] expression
          params: Identifier[172,173] name="x"
          body: BinaryExpression[177,182] operator="+"
            left: Identifier[177,178] name="x"
            right: Literal[181,182] value=1 raw="1"
        arguments[1]: ArrowFunctionExpression[186,196] expression
          params: Identifier[186,187] name="x"
          body: BinaryExpression[191,196] operator="*"
            left: Identifier[191,192] name="x"
            right: Literal[195,196] value=3 raw="3"
        arguments[2]: ArrowFunctionExpression[200,210] expression
          params: Identifier[200,201] name="x"
          body: BinaryExpression[205,210] operator="-"
            left: Identifier[205,206] name="x"
            right: Literal[209,210] value=6 raw="6"
  body[5]: ExpressionStatement[216,223]
    expression: CallExpression[216,222]
      callee: Identifier[216,219] name="bar"
      arguments: Literal[220,221] value=6 raw="6"
```

## prints {"mode":"beautify"}: code

```
import { flowRight } from "lodash";

const foo = flowRight((x) => x + 1, (x) => x * 3, (x) => x - 6);

foo(6);

import * as _ from "lodash";

const bar = _.flowRight((x) => x + 1, (x) => x * 3, (x) => x - 6);

bar(6);
```

## prints {"mode":"minify"}: code

```
import{flowRight}from"lodash";const foo=flowRight(x=>x+1,x=>x*3,x=>x-6);foo(6);import*as _ from"lodash";const bar=_.flowRight(x=>x+1,x=>x*3,x=>x-6);bar(6);
```

## prints {"mode":"copy"}: code

```
import { flowRight } from "lodash";

const foo = flowRight(
  x => x + 1,
  x => x * 3,
  x => x - 6,
);

foo(6);

import * as _ from "lodash";

const bar = _.flowRight(
  x => x + 1,
  x => x * 3,
  x => x - 6,
);

bar(6);

```
