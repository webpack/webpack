## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] function[15,23] name[24,26] ([26,27] )[27,28] {[29,30] string[33,45|34,44]="use strict" ;[45,46] }[47,48] function[50,58] name[59,61] ([61,62] )[62,63] {[64,65] string[68,78|69,77]="ngInject" ;[78,79] name[82,88] .[88,89] name[89,95] ([95,96] this[96,100] ,[100,101] {[102,103] name[104,108] ,[108,109] name[110,119] }[120,121] )[121,122] ;[122,123] }[124,125] function[127,135] name[136,138] ([138,139] )[139,140] {[141,142] string[146,156|147,155]="ngInject" ;[156,157] name[161,167] .[167,168] name[168,174] ([174,175] this[175,179] ,[179,180] {[181,182] name[183,187] ,[187,188] name[189,198] }[199,200] )[200,201] ;[201,202] }[204,205] function[207,215] name[216,218] ([218,219] )[219,220] {[221,222] string[225,235|226,234]="ngInject" ;[235,236] name[241,247] .[247,248] name[248,254] ([254,255] this[255,259] ,[259,260] {[261,262] name[263,267] ,[267,268] name[269,278] }[279,280] )[280,281] ;[281,282] }[283,284] end=285
```

## parses: tree

```
Program[0,285] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: FunctionDeclaration[15,48]
    id: Identifier[24,26] name="f1"
    body: BlockStatement[29,48]
      body: ExpressionStatement[33,46] directive="use strict"
        expression: Literal[33,45] value="use strict" raw="\"use strict\""
  body[2]: FunctionDeclaration[50,125]
    id: Identifier[59,61] name="f2"
    body: BlockStatement[64,125]
      body[0]: ExpressionStatement[68,79] directive="ngInject"
        expression: Literal[68,78] value="ngInject" raw="'ngInject'"
      body[1]: ExpressionStatement[82,123]
        expression: CallExpression[82,122]
          callee: MemberExpression[82,95]
            object: Identifier[82,88] name="Object"
            property: Identifier[89,95] name="assign"
          arguments[0]: ThisExpression[96,100]
          arguments[1]: ObjectExpression[102,121]
            properties[0]: Property[104,108] shorthand kind="init"
              key: Identifier[104,108] name="$log"
              value: Identifier[104,108] name="$log"
            properties[1]: Property[110,119] shorthand kind="init"
              key: Identifier[110,119] name="$uibModal"
              value: Identifier[110,119] name="$uibModal"
  body[3]: FunctionDeclaration[127,205]
    id: Identifier[136,138] name="f3"
    body: BlockStatement[141,205]
      body[0]: ExpressionStatement[146,157] directive="ngInject"
        expression: Literal[146,156] value="ngInject" raw="'ngInject'"
      body[1]: ExpressionStatement[161,202]
        expression: CallExpression[161,201]
          callee: MemberExpression[161,174]
            object: Identifier[161,167] name="Object"
            property: Identifier[168,174] name="assign"
          arguments[0]: ThisExpression[175,179]
          arguments[1]: ObjectExpression[181,200]
            properties[0]: Property[183,187] shorthand kind="init"
              key: Identifier[183,187] name="$log"
              value: Identifier[183,187] name="$log"
            properties[1]: Property[189,198] shorthand kind="init"
              key: Identifier[189,198] name="$uibModal"
              value: Identifier[189,198] name="$uibModal"
  body[4]: FunctionDeclaration[207,284]
    id: Identifier[216,218] name="f4"
    body: BlockStatement[221,284]
      body[0]: ExpressionStatement[225,236] directive="ngInject"
        expression: Literal[225,235] value="ngInject" raw="'ngInject'"
      body[1]: ExpressionStatement[241,282]
        expression: CallExpression[241,281]
          callee: MemberExpression[241,254]
            object: Identifier[241,247] name="Object"
            property: Identifier[248,254] name="assign"
          arguments[0]: ThisExpression[255,259]
          arguments[1]: ObjectExpression[261,280]
            properties[0]: Property[263,267] shorthand kind="init"
              key: Identifier[263,267] name="$log"
              value: Identifier[263,267] name="$log"
            properties[1]: Property[269,278] shorthand kind="init"
              key: Identifier[269,278] name="$uibModal"
              value: Identifier[269,278] name="$uibModal"
```

## prints {"mode":"beautify"}: code

```
"use strict";

function f1() {
  "use strict";
}

function f2() {
  "ngInject";
  Object.assign(this, { $log: $log, $uibModal: $uibModal });
}

function f3() {
  "ngInject";

  Object.assign(this, { $log: $log, $uibModal: $uibModal });
}

function f4() {
  "ngInject";

  Object.assign(this, { $log: $log, $uibModal: $uibModal });
}
```

## prints {"mode":"minify"}: code

```
"use strict";function f1(){"use strict"}function f2(){"ngInject";Object.assign(this,{$log:$log,$uibModal:$uibModal})}function f3(){"ngInject";Object.assign(this,{$log:$log,$uibModal:$uibModal})}function f4(){"ngInject";Object.assign(this,{$log:$log,$uibModal:$uibModal})}
```

## prints {"mode":"copy"}: code

```
"use strict";

function f1() {
  "use strict";
}

function f2() {
  'ngInject';
  Object.assign(this, { $log, $uibModal });
}

function f3() {

  'ngInject';

  Object.assign(this, { $log, $uibModal });

}

function f4() {
  'ngInject';


  Object.assign(this, { $log, $uibModal });
}

```
