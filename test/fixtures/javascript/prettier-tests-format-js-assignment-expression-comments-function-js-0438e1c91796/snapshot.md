## tokenizes: tokens

```
name[0,2] =[3,4] ([5,6] name[9,10] =[11,12] comment[15,24|17,24|15,17]// name[27,28] )[29,30] =>[31,33] {[34,35] }[35,36] ;[36,37] name[41,43] =[44,45] ([46,47] name[50,51] =[52,53] comment[54,63|56,63|54,56]// name[66,67] )[68,69] =>[70,72] {[73,74] }[74,75] ;[75,76] name[80,82] =[83,84] ([85,86] name[89,90] =[91,92] name[95,96] comment[97,106|99,106|97,99]// )[107,108] =>[109,111] {[112,113] }[113,114] ;[114,115] name[119,121] =[122,123] comment[124,134|126,134|124,126]// ([137,138] )[138,139] =>[140,142] {[143,144] }[144,145] ;[145,146] name[148,150] =[151,152] comment[158,168|160,168|158,160]// ([173,174] )[174,175] =>[176,178] {[179,180] }[180,181] name[185,187] =[188,189] comment[190,203|192,201|190,192]/* comment[209,219|211,219|209,211]// ([225,226] )[226,227] =>[228,230] {[231,232] }[232,233] name[237,240] name[241,243] =[244,245] ([246,247] name[250,251] =[252,253] comment[256,265|258,265|256,258]// name[268,269] )[270,271] =>[272,274] {[275,276] }[276,277] ;[277,278] name[282,285] name[286,288] =[289,290] ([291,292] name[295,296] =[297,298] comment[299,308|301,308|299,301]// name[311,312] )[313,314] =>[315,317] {[318,319] }[319,320] ;[320,321] name[325,328] name[329,331] =[332,333] ([334,335] name[338,339] =[340,341] name[344,345] comment[346,355|348,355|346,348]// )[356,357] =>[358,360] {[361,362] }[362,363] ;[363,364] name[368,371] name[372,374] =[375,376] comment[377,387|379,387|377,379]// ([390,391] )[391,392] =>[393,395] {[396,397] }[397,398] ;[398,399] name[403,406] name[407,409] =[410,411] comment[417,427|419,427|417,419]// ([433,434] )[434,435] =>[436,438] {[439,440] }[440,441] name[445,448] name[449,451] =[452,453] comment[454,467|456,465|454,456]/* comment[473,483|475,483|473,475]// ([489,490] )[490,491] =>[492,494] {[495,496] }[496,497] end=498
```

## parses: tree

```
Program[0,498] sourceType="module"
  body[0]: ExpressionStatement[0,37]
    expression: AssignmentExpression[0,36] operator="="
      left: Identifier[0,2] name="f1"
      right: ArrowFunctionExpression[5,36]
        params: AssignmentPattern[9,28]
          left: Identifier[9,10] name="a"
          right: Identifier[27,28] name="b"
        body: BlockStatement[34,36]
  body[1]: ExpressionStatement[41,76]
    expression: AssignmentExpression[41,75] operator="="
      left: Identifier[41,43] name="f2"
      right: ArrowFunctionExpression[46,75]
        params: AssignmentPattern[50,67]
          left: Identifier[50,51] name="a"
          right: Identifier[66,67] name="b"
        body: BlockStatement[73,75]
  body[2]: ExpressionStatement[80,115]
    expression: AssignmentExpression[80,114] operator="="
      left: Identifier[80,82] name="f3"
      right: ArrowFunctionExpression[85,114]
        params: AssignmentPattern[89,96]
          left: Identifier[89,90] name="a"
          right: Identifier[95,96] name="b"
        body: BlockStatement[112,114]
  body[3]: ExpressionStatement[119,146]
    expression: AssignmentExpression[119,145] operator="="
      left: Identifier[119,121] name="f4"
      right: ArrowFunctionExpression[137,145]
        body: BlockStatement[143,145]
  body[4]: ExpressionStatement[148,181]
    expression: AssignmentExpression[148,181] operator="="
      left: Identifier[148,150] name="f5"
      right: ArrowFunctionExpression[173,181]
        body: BlockStatement[179,181]
  body[5]: ExpressionStatement[185,233]
    expression: AssignmentExpression[185,233] operator="="
      left: Identifier[185,187] name="f6"
      right: ArrowFunctionExpression[225,233]
        body: BlockStatement[231,233]
  body[6]: VariableDeclaration[237,278] kind="let"
    declarations: VariableDeclarator[241,277]
      id: Identifier[241,243] name="f1"
      init: ArrowFunctionExpression[246,277]
        params: AssignmentPattern[250,269]
          left: Identifier[250,251] name="a"
          right: Identifier[268,269] name="b"
        body: BlockStatement[275,277]
  body[7]: VariableDeclaration[282,321] kind="let"
    declarations: VariableDeclarator[286,320]
      id: Identifier[286,288] name="f2"
      init: ArrowFunctionExpression[291,320]
        params: AssignmentPattern[295,312]
          left: Identifier[295,296] name="a"
          right: Identifier[311,312] name="b"
        body: BlockStatement[318,320]
  body[8]: VariableDeclaration[325,364] kind="let"
    declarations: VariableDeclarator[329,363]
      id: Identifier[329,331] name="f3"
      init: ArrowFunctionExpression[334,363]
        params: AssignmentPattern[338,345]
          left: Identifier[338,339] name="a"
          right: Identifier[344,345] name="b"
        body: BlockStatement[361,363]
  body[9]: VariableDeclaration[368,399] kind="let"
    declarations: VariableDeclarator[372,398]
      id: Identifier[372,374] name="f4"
      init: ArrowFunctionExpression[390,398]
        body: BlockStatement[396,398]
  body[10]: VariableDeclaration[403,441] kind="let"
    declarations: VariableDeclarator[407,441]
      id: Identifier[407,409] name="f5"
      init: ArrowFunctionExpression[433,441]
        body: BlockStatement[439,441]
  body[11]: VariableDeclaration[445,497] kind="let"
    declarations: VariableDeclarator[449,497]
      id: Identifier[449,451] name="f6"
      init: ArrowFunctionExpression[489,497]
        body: BlockStatement[495,497]
```

## prints {"mode":"beautify"}: code

```
f1 = (a = b) => {};

f2 = (a = b) => {};

f3 = (a = b) => {};

f4 = () => {};

f5 = () => {};

f6 = () => {};

let f1 = (a = b) => {};

let f2 = (a = b) => {};

let f3 = (a = b) => {};

let f4 = () => {};

let f5 = () => {};

let f6 = () => {};
```

## prints {"mode":"minify"}: code

```
f1=(a=b)=>{};f2=(a=b)=>{};f3=(a=b)=>{};f4=()=>{};f5=()=>{};f6=()=>{};let f1=(a=b)=>{};let f2=(a=b)=>{};let f3=(a=b)=>{};let f4=()=>{};let f5=()=>{};let f6=()=>{};
```

## prints {"mode":"copy"}: code

```
f1 = (
  a =
  //comment
  b
) => {};
  
f2 = (
  a = //comment
  b
) => {};
  
f3 = (
  a =
  b //comment
) => {};
  
f4 = // Comment
  () => {};

f5 =
  
  // Comment
  
 () => {}
  
f6 = /* comment */
  
  // Comment
  
  () => {}
  
let f1 = (
  a =
  //comment
  b
) => {};
  
let f2 = (
  a = //comment
  b
) => {};
  
let f3 = (
  a =
  b //comment
) => {};
  
let f4 = // Comment
  () => {};
  
let f5 =
  
  // Comment
  
  () => {}
  
let f6 = /* comment */
  
  // Comment
  
  () => {}

```
