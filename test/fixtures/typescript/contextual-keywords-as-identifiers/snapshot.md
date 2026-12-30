## blanks: code

```
const type = 1;
const declare = 2;
const namespace = 3;
const abstract = 4;
const as = 5;
const satisfies = 6;
const module = 7;
type;
declare;
namespace;
abstract;
type = declare + namespace;
let result = as       ;

```

## tokenizes: tokens

```
const[0,5] name[6,10] =[11,12] num[13,14] ;[14,15] const[16,21] name[22,29] =[30,31] num[32,33] ;[33,34] const[35,40] name[41,50] =[51,52] num[53,54] ;[54,55] const[56,61] name[62,70] =[71,72] num[73,74] ;[74,75] const[76,81] name[82,84] =[85,86] num[87,88] ;[88,89] const[90,95] name[96,105] =[106,107] num[108,109] ;[109,110] const[111,116] name[117,123] =[124,125] num[126,127] ;[127,128] name[129,133] ;[133,134] name[135,142] ;[142,143] name[144,153] ;[153,154] name[155,163] ;[163,164] name[165,169] =[170,171] name[172,179] +/-[180,181] name[182,191] ;[191,192] name[193,196] name[197,203] =[204,205] name[206,208] ;[215,216] end=217
```

## parses: tree

```
Program[0,217] sourceType="module"
  body[0]: VariableDeclaration[0,15] kind="const"
    declarations: VariableDeclarator[6,14]
      id: Identifier[6,10] name="type"
      init: Literal[13,14] value=1 raw="1"
  body[1]: VariableDeclaration[16,34] kind="const"
    declarations: VariableDeclarator[22,33]
      id: Identifier[22,29] name="declare"
      init: Literal[32,33] value=2 raw="2"
  body[2]: VariableDeclaration[35,55] kind="const"
    declarations: VariableDeclarator[41,54]
      id: Identifier[41,50] name="namespace"
      init: Literal[53,54] value=3 raw="3"
  body[3]: VariableDeclaration[56,75] kind="const"
    declarations: VariableDeclarator[62,74]
      id: Identifier[62,70] name="abstract"
      init: Literal[73,74] value=4 raw="4"
  body[4]: VariableDeclaration[76,89] kind="const"
    declarations: VariableDeclarator[82,88]
      id: Identifier[82,84] name="as"
      init: Literal[87,88] value=5 raw="5"
  body[5]: VariableDeclaration[90,110] kind="const"
    declarations: VariableDeclarator[96,109]
      id: Identifier[96,105] name="satisfies"
      init: Literal[108,109] value=6 raw="6"
  body[6]: VariableDeclaration[111,128] kind="const"
    declarations: VariableDeclarator[117,127]
      id: Identifier[117,123] name="module"
      init: Literal[126,127] value=7 raw="7"
  body[7]: ExpressionStatement[129,134]
    expression: Identifier[129,133] name="type"
  body[8]: ExpressionStatement[135,143]
    expression: Identifier[135,142] name="declare"
  body[9]: ExpressionStatement[144,154]
    expression: Identifier[144,153] name="namespace"
  body[10]: ExpressionStatement[155,164]
    expression: Identifier[155,163] name="abstract"
  body[11]: ExpressionStatement[165,192]
    expression: AssignmentExpression[165,191] operator="="
      left: Identifier[165,169] name="type"
      right: BinaryExpression[172,191] operator="+"
        left: Identifier[172,179] name="declare"
        right: Identifier[182,191] name="namespace"
  body[12]: VariableDeclaration[193,216] kind="let"
    declarations: VariableDeclarator[197,208]
      id: Identifier[197,203] name="result"
      init: Identifier[206,208] name="as"
```

## prints {"mode":"beautify"}: code

```
const type = 1;
const declare = 2;
const namespace = 3;
const abstract = 4;
const as = 5;
const satisfies = 6;
const module = 7;
type;
declare;
namespace;
abstract;
type = declare + namespace;
let result = as;
```

## prints {"mode":"minify"}: code

```
const type=1;const declare=2;const namespace=3;const abstract=4;const as=5;const satisfies=6;const module=7;type;declare;namespace;abstract;type=declare+namespace;let result=as;
```

## prints {"mode":"copy"}: code

```
const type = 1;
const declare = 2;
const namespace = 3;
const abstract = 4;
const as = 5;
const satisfies = 6;
const module = 7;
type;
declare;
namespace;
abstract;
type = declare + namespace;
let result = as       ;

```

## writes TypeScript's nodes: tree

```
Program[0,217] sourceType="module"
  body[0]: VariableDeclaration[0,15] kind="const"
    declarations: VariableDeclarator[6,14]
      id: Identifier[6,10] name="type"
      init: Literal[13,14] value=1 raw="1"
  body[1]: VariableDeclaration[16,34] kind="const"
    declarations: VariableDeclarator[22,33]
      id: Identifier[22,29] name="declare"
      init: Literal[32,33] value=2 raw="2"
  body[2]: VariableDeclaration[35,55] kind="const"
    declarations: VariableDeclarator[41,54]
      id: Identifier[41,50] name="namespace"
      init: Literal[53,54] value=3 raw="3"
  body[3]: VariableDeclaration[56,75] kind="const"
    declarations: VariableDeclarator[62,74]
      id: Identifier[62,70] name="abstract"
      init: Literal[73,74] value=4 raw="4"
  body[4]: VariableDeclaration[76,89] kind="const"
    declarations: VariableDeclarator[82,88]
      id: Identifier[82,84] name="as"
      init: Literal[87,88] value=5 raw="5"
  body[5]: VariableDeclaration[90,110] kind="const"
    declarations: VariableDeclarator[96,109]
      id: Identifier[96,105] name="satisfies"
      init: Literal[108,109] value=6 raw="6"
  body[6]: VariableDeclaration[111,128] kind="const"
    declarations: VariableDeclarator[117,127]
      id: Identifier[117,123] name="module"
      init: Literal[126,127] value=7 raw="7"
  body[7]: ExpressionStatement[129,134]
    expression: Identifier[129,133] name="type"
  body[8]: ExpressionStatement[135,143]
    expression: Identifier[135,142] name="declare"
  body[9]: ExpressionStatement[144,154]
    expression: Identifier[144,153] name="namespace"
  body[10]: ExpressionStatement[155,164]
    expression: Identifier[155,163] name="abstract"
  body[11]: ExpressionStatement[165,192]
    expression: AssignmentExpression[165,191] operator="="
      left: Identifier[165,169] name="type"
      right: BinaryExpression[172,191] operator="+"
        left: Identifier[172,179] name="declare"
        right: Identifier[182,191] name="namespace"
  body[12]: VariableDeclaration[193,216] kind="let"
    declarations: VariableDeclarator[197,215]
      id: Identifier[197,203] name="result"
      init: TSAsExpression[206,215]
        expression: Identifier[206,208] name="as"
        typeAnnotation: TSAnyKeyword[212,215]
```

## prints {"typescript":true,"mode":"beautify"}: code

```
const type = 1;
const declare = 2;
const namespace = 3;
const abstract = 4;
const as = 5;
const satisfies = 6;
const module = 7;
type;
declare;
namespace;
abstract;
type = declare + namespace;
let result = as as any;
```

## prints {"typescript":true,"mode":"minify"}: code

```
const type=1;const declare=2;const namespace=3;const abstract=4;const as=5;const satisfies=6;const module=7;type;declare;namespace;abstract;type=declare+namespace;let result=as as any;
```
