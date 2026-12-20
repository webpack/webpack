## tokenizes: tokens

```
import[0,6] {[7,8] name[9,13] }[14,15] name[16,20] string[21,29|22,28]="lodash" ;[29,30] const[32,37] name[38,41] =[42,43] name[44,48] ([48,49] name[52,53] =>[54,56] name[57,58] +/-[59,60] num[61,62] ,[62,63] name[66,67] =>[68,70] name[71,72] *[73,74] num[75,76] ,[76,77] name[80,81] =>[82,84] name[85,86] +/-[87,88] num[89,90] ,[90,91] )[92,93] ;[93,94] name[96,99] ([99,100] num[100,101] )[101,102] ;[102,103] import[105,111] *[112,113] name[114,116] name[117,118] name[119,123] string[124,132|125,131]="lodash" ;[132,133] const[135,140] name[141,144] =[145,146] name[147,148] .[148,149] name[149,153] ([153,154] name[157,158] =>[159,161] name[162,163] +/-[164,165] num[166,167] ,[167,168] name[171,172] =>[173,175] name[176,177] *[178,179] num[180,181] ,[181,182] name[185,186] =>[187,189] name[190,191] +/-[192,193] num[194,195] ,[195,196] )[197,198] ;[198,199] name[201,204] ([204,205] num[205,206] )[206,207] ;[207,208] end=209
```

## parses: tree

```
Program[0,209] sourceType="module"
  body[0]: ImportDeclaration[0,30]
    specifiers: ImportSpecifier[9,13]
      imported: Identifier[9,13] name="flow"
      local: Identifier[9,13] name="flow"
    source: Literal[21,29] value="lodash" raw="\"lodash\""
  body[1]: VariableDeclaration[32,94] kind="const"
    declarations: VariableDeclarator[38,93]
      id: Identifier[38,41] name="foo"
      init: CallExpression[44,93]
        callee: Identifier[44,48] name="flow"
        arguments[0]: ArrowFunctionExpression[52,62] expression
          params: Identifier[52,53] name="x"
          body: BinaryExpression[57,62] operator="+"
            left: Identifier[57,58] name="x"
            right: Literal[61,62] value=1 raw="1"
        arguments[1]: ArrowFunctionExpression[66,76] expression
          params: Identifier[66,67] name="x"
          body: BinaryExpression[71,76] operator="*"
            left: Identifier[71,72] name="x"
            right: Literal[75,76] value=3 raw="3"
        arguments[2]: ArrowFunctionExpression[80,90] expression
          params: Identifier[80,81] name="x"
          body: BinaryExpression[85,90] operator="-"
            left: Identifier[85,86] name="x"
            right: Literal[89,90] value=6 raw="6"
  body[2]: ExpressionStatement[96,103]
    expression: CallExpression[96,102]
      callee: Identifier[96,99] name="foo"
      arguments: Literal[100,101] value=6 raw="6"
  body[3]: ImportDeclaration[105,133]
    specifiers: ImportNamespaceSpecifier[112,118]
      local: Identifier[117,118] name="_"
    source: Literal[124,132] value="lodash" raw="\"lodash\""
  body[4]: VariableDeclaration[135,199] kind="const"
    declarations: VariableDeclarator[141,198]
      id: Identifier[141,144] name="bar"
      init: CallExpression[147,198]
        callee: MemberExpression[147,153]
          object: Identifier[147,148] name="_"
          property: Identifier[149,153] name="flow"
        arguments[0]: ArrowFunctionExpression[157,167] expression
          params: Identifier[157,158] name="x"
          body: BinaryExpression[162,167] operator="+"
            left: Identifier[162,163] name="x"
            right: Literal[166,167] value=1 raw="1"
        arguments[1]: ArrowFunctionExpression[171,181] expression
          params: Identifier[171,172] name="x"
          body: BinaryExpression[176,181] operator="*"
            left: Identifier[176,177] name="x"
            right: Literal[180,181] value=3 raw="3"
        arguments[2]: ArrowFunctionExpression[185,195] expression
          params: Identifier[185,186] name="x"
          body: BinaryExpression[190,195] operator="-"
            left: Identifier[190,191] name="x"
            right: Literal[194,195] value=6 raw="6"
  body[5]: ExpressionStatement[201,208]
    expression: CallExpression[201,207]
      callee: Identifier[201,204] name="bar"
      arguments: Literal[205,206] value=6 raw="6"
```

## prints {"mode":"beautify"}: code

```
import { flow } from "lodash";

const foo = flow((x) => x + 1, (x) => x * 3, (x) => x - 6);

foo(6);

import * as _ from "lodash";

const bar = _.flow((x) => x + 1, (x) => x * 3, (x) => x - 6);

bar(6);
```

## prints {"mode":"minify"}: code

```
import{flow}from"lodash";const foo=flow(x=>x+1,x=>x*3,x=>x-6);foo(6);import*as _ from"lodash";const bar=_.flow(x=>x+1,x=>x*3,x=>x-6);bar(6);
```

## prints {"mode":"copy"}: code

```
import { flow } from "lodash";

const foo = flow(
  x => x + 1,
  x => x * 3,
  x => x - 6,
);

foo(6);

import * as _ from "lodash";

const bar = _.flow(
  x => x + 1,
  x => x * 3,
  x => x - 6,
);

bar(6);

```
