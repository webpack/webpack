## tokenizes: tokens

```
var[0,3] name[4,7] =[7,8] {[8,9] }[9,10] ,[10,11] name[11,12] =[12,13] ([13,14] )[14,15] =>[15,17] name[17,24] .[24,25] name[25,28] ([28,29] string[29,32|30,31]="g" )[32,33] ,[33,34] name[34,35] =[35,36] name[36,37] ,[37,38] name[38,39] =[39,40] name[40,41] ,[41,42] name[42,43] =[43,44] name[44,45] ;[45,46] function[46,54] name[55,56] ([56,57] name[57,58] )[58,59] {[60,61] this[62,66] .[66,67] name[67,68] =[69,70] name[71,72] ;[72,73] }[74,75] class[76,81] name[82,83] {[84,85] name[86,97] ([97,98] name[98,99] )[99,100] {[101,102] this[103,107] .[107,108] name[108,109] =[110,111] name[112,113] ;[113,114] }[115,116] }[117,118] class[119,124] name[125,126] {[127,128] }[128,129] name[130,133] .[133,134] name[134,135] =[136,137] new[138,141] name[142,143] ([143,144] num[144,145] ,[145,146] num[147,148] ,[148,149] name[150,151] ([151,152] )[152,153] ,[153,154] num[155,156] )[156,157] ;[157,158] name[159,162] .[162,163] name[163,164] =[165,166] new[167,170] name[171,172] ([172,173] num[173,174] ,[174,175] num[176,177] ,[177,178] [[179,180] name[180,181] ([181,182] )[182,183] ][183,184] ,[184,185] {[186,187] name[188,189] :[189,190] !/~[191,192] name[192,193] ([193,194] )[194,195] }[196,197] ,[197,198] void[199,203] name[204,205] ([205,206] )[206,207] )[207,208] ;[208,209] name[210,213] .[213,214] name[214,215] =[216,217] new[218,221] name[222,223] ([223,224] num[224,225] ,[225,226] num[227,228] )[228,229] ;[229,230] name[231,234] .[234,235] name[235,236] =[237,238] new[239,242] ([243,244] function[244,252] ([253,254] )[254,255] {[256,257] this[258,262] .[262,263] name[263,264] =[265,266] num[267,268] ;[268,269] }[270,271] )[271,272] ([272,273] num[273,274] ,[274,275] num[276,277] )[277,278] ;[278,279] name[280,283] .[283,284] name[284,285] =[286,287] new[288,291] ([292,293] class[293,298] {[299,300] name[301,312] ([312,313] )[313,314] {[315,316] this[317,321] .[321,322] name[322,323] =[324,325] num[326,327] ;[327,328] }[329,330] }[331,332] )[332,333] ([333,334] num[334,335] ,[335,336] num[337,338] )[338,339] ;[339,340] name[341,344] .[344,345] name[345,346] =[347,348] new[349,352] ([353,354] function[354,362] ([363,364] {[364,365] name[366,371] }[372,373] )[373,374] {[375,376] this[377,381] .[381,382] name[382,387] =[388,389] name[390,395] ;[395,396] }[397,398] )[398,399] ([399,400] {[400,401] name[402,407] :[407,408] num[409,410] }[411,412] ,[412,413] num[414,415] ,[415,416] num[417,418] )[418,419] ;[419,420] name[421,424] .[424,425] name[425,426] =[427,428] name[429,430] ;[430,431] name[432,435] .[435,436] name[436,437] =[438,439] name[440,441] ;[441,442] end=443
```

## parses: tree

```
Program[0,443] sourceType="module"
  body[0]: VariableDeclaration[0,46] kind="var"
    declarations[0]: VariableDeclarator[4,10]
      id: Identifier[4,7] name="out"
      init: ObjectExpression[8,10]
    declarations[1]: VariableDeclarator[11,33]
      id: Identifier[11,12] name="g"
      init: ArrowFunctionExpression[13,33] expression
        body: CallExpression[17,33]
          callee: MemberExpression[17,28]
            object: Identifier[17,24] name="console"
            property: Identifier[25,28] name="log"
          arguments: Literal[29,32] value="g" raw="\"g\""
    declarations[2]: VariableDeclarator[34,37]
      id: Identifier[34,35] name="h"
      init: Identifier[36,37] name="g"
    declarations[3]: VariableDeclarator[38,41]
      id: Identifier[38,39] name="k"
      init: Identifier[40,41] name="g"
    declarations[4]: VariableDeclarator[42,45]
      id: Identifier[42,43] name="m"
      init: Identifier[44,45] name="g"
  body[1]: FunctionDeclaration[46,75]
    id: Identifier[55,56] name="F"
    params: Identifier[57,58] name="a"
    body: BlockStatement[60,75]
      body: ExpressionStatement[62,73]
        expression: AssignmentExpression[62,72] operator="="
          left: MemberExpression[62,68]
            object: ThisExpression[62,66]
            property: Identifier[67,68] name="a"
          right: Identifier[71,72] name="a"
  body[2]: ClassDeclaration[76,118]
    id: Identifier[82,83] name="C"
    body: ClassBody[84,118]
      body: MethodDefinition[86,116] kind="constructor"
        key: Identifier[86,97] name="constructor"
        value: FunctionExpression[97,116]
          params: Identifier[98,99] name="a"
          body: BlockStatement[101,116]
            body: ExpressionStatement[103,114]
              expression: AssignmentExpression[103,113] operator="="
                left: MemberExpression[103,109]
                  object: ThisExpression[103,107]
                  property: Identifier[108,109] name="a"
                right: Identifier[112,113] name="a"
  body[3]: ClassDeclaration[119,129]
    id: Identifier[125,126] name="B"
    body: ClassBody[127,129]
  body[4]: ExpressionStatement[130,158]
    expression: AssignmentExpression[130,157] operator="="
      left: MemberExpression[130,135]
        object: Identifier[130,133] name="out"
        property: Identifier[134,135] name="f"
      right: NewExpression[138,157]
        callee: Identifier[142,143] name="F"
        arguments[0]: Literal[144,145] value=1 raw="1"
        arguments[1]: Literal[147,148] value=2 raw="2"
        arguments[2]: CallExpression[150,153]
          callee: Identifier[150,151] name="g"
        arguments[3]: Literal[155,156] value=3 raw="3"
  body[5]: ExpressionStatement[159,209]
    expression: AssignmentExpression[159,208] operator="="
      left: MemberExpression[159,164]
        object: Identifier[159,162] name="out"
        property: Identifier[163,164] name="c"
      right: NewExpression[167,208]
        callee: Identifier[171,172] name="C"
        arguments[0]: Literal[173,174] value=1 raw="1"
        arguments[1]: Literal[176,177] value=2 raw="2"
        arguments[2]: ArrayExpression[179,184]
          elements: CallExpression[180,183]
            callee: Identifier[180,181] name="h"
        arguments[3]: ObjectExpression[186,197]
          properties: Property[188,195] kind="init"
            key: Identifier[188,189] name="k"
            value: UnaryExpression[191,195] prefix operator="!"
              argument: CallExpression[192,195]
                callee: Identifier[192,193] name="k"
        arguments[4]: UnaryExpression[199,207] prefix operator="void"
          argument: CallExpression[204,207]
            callee: Identifier[204,205] name="m"
  body[6]: ExpressionStatement[210,230]
    expression: AssignmentExpression[210,229] operator="="
      left: MemberExpression[210,215]
        object: Identifier[210,213] name="out"
        property: Identifier[214,215] name="b"
      right: NewExpression[218,229]
        callee: Identifier[222,223] name="B"
        arguments[0]: Literal[224,225] value=1 raw="1"
        arguments[1]: Literal[227,228] value=2 raw="2"
  body[7]: ExpressionStatement[231,279]
    expression: AssignmentExpression[231,278] operator="="
      left: MemberExpression[231,236]
        object: Identifier[231,234] name="out"
        property: Identifier[235,236] name="e"
      right: NewExpression[239,278]
        callee: FunctionExpression[244,271]
          body: BlockStatement[256,271]
            body: ExpressionStatement[258,269]
              expression: AssignmentExpression[258,268] operator="="
                left: MemberExpression[258,264]
                  object: ThisExpression[258,262]
                  property: Identifier[263,264] name="e"
                right: Literal[267,268] value=1 raw="1"
        arguments[0]: Literal[273,274] value=1 raw="1"
        arguments[1]: Literal[276,277] value=2 raw="2"
  body[8]: ExpressionStatement[280,340]
    expression: AssignmentExpression[280,339] operator="="
      left: MemberExpression[280,285]
        object: Identifier[280,283] name="out"
        property: Identifier[284,285] name="x"
      right: NewExpression[288,339]
        callee: ClassExpression[293,332]
          body: ClassBody[299,332]
            body: MethodDefinition[301,330] kind="constructor"
              key: Identifier[301,312] name="constructor"
              value: FunctionExpression[312,330]
                body: BlockStatement[315,330]
                  body: ExpressionStatement[317,328]
                    expression: AssignmentExpression[317,327] operator="="
                      left: MemberExpression[317,323]
                        object: ThisExpression[317,321]
                        property: Identifier[322,323] name="x"
                      right: Literal[326,327] value=1 raw="1"
        arguments[0]: Literal[334,335] value=1 raw="1"
        arguments[1]: Literal[337,338] value=2 raw="2"
  body[9]: ExpressionStatement[341,420]
    expression: AssignmentExpression[341,419] operator="="
      left: MemberExpression[341,346]
        object: Identifier[341,344] name="out"
        property: Identifier[345,346] name="d"
      right: NewExpression[349,419]
        callee: FunctionExpression[354,398]
          params: ObjectPattern[364,373]
            properties: Property[366,371] shorthand kind="init"
              key: Identifier[366,371] name="value"
              value: Identifier[366,371] name="value"
          body: BlockStatement[375,398]
            body: ExpressionStatement[377,396]
              expression: AssignmentExpression[377,395] operator="="
                left: MemberExpression[377,387]
                  object: ThisExpression[377,381]
                  property: Identifier[382,387] name="value"
                right: Identifier[390,395] name="value"
        arguments[0]: ObjectExpression[400,412]
          properties: Property[402,410] kind="init"
            key: Identifier[402,407] name="value"
            value: Literal[409,410] value=1 raw="1"
        arguments[1]: Literal[414,415] value=2 raw="2"
        arguments[2]: Literal[417,418] value=3 raw="3"
  body[10]: ExpressionStatement[421,431]
    expression: AssignmentExpression[421,430] operator="="
      left: MemberExpression[421,426]
        object: Identifier[421,424] name="out"
        property: Identifier[425,426] name="F"
      right: Identifier[429,430] name="F"
  body[11]: ExpressionStatement[432,442]
    expression: AssignmentExpression[432,441] operator="="
      left: MemberExpression[432,437]
        object: Identifier[432,435] name="out"
        property: Identifier[436,437] name="C"
      right: Identifier[440,441] name="C"
```

## prints {"mode":"beautify"}: code

```
var out = {}, g = () => console.log("g"), h = g, k = g, m = g;
function F(a) {
  this.a = a;
}
class C {
  constructor(a) {
    this.a = a;
  }
}
class B {}
out.f = new F(1, 2, g(), 3);
out.c = new C(1, 2, [h()], { k: !k() }, void m());
out.b = new B(1, 2);
out.e =
  new function () {
    this.e = 1;
  }(1, 2);
out.x =
  new class {
    constructor() {
      this.x = 1;
    }
  }(1, 2);
out.d =
  new function ({ value }) {
    this.value = value;
  }({ value: 1 }, 2, 3);
out.F = F;
out.C = C;
```

## prints {"mode":"minify"}: code

```
var out={},g=()=>console.log("g"),h=g,k=g,m=g;function F(a){this.a=a}class C{constructor(a){this.a=a}}class B{}out.f=new F(1,2,g(),3);out.c=new C(1,2,[h()],{k:!k()},void m());out.b=new B(1,2);out.e=new function(){this.e=1}(1,2);out.x=new class{constructor(){this.x=1}}(1,2);out.d=new function({value}){this.value=value}({value:1},2,3);out.F=F;out.C=C;
```

## prints {"mode":"minify","compress":{"ecma":2020,"toplevel":true},"ecma":2020,"mangle":false}: code

```
var out={},g=()=>console.log(`g`);function F(a){this.a=a}class C{constructor(a){this.a=a}}class B{}out.f=new F(1,g()),out.c=new C(1,g(),g(),g()),out.b=new B,out.e=new function(){this.e=1},out.x=new class{constructor(){this.x=1}},out.d=new function({value}){this.value=value}({value:1}),out.F=F,out.C=C;
```

## prints {"mode":"copy"}: code

```
var out={},g=()=>console.log("g"),h=g,k=g,m=g;function F(a) { this.a = a; }
class C { constructor(a) { this.a = a; } }
class B {}
out.f = new F(1, 2, g(), 3);
out.c = new C(1, 2, [h()], { k: !k() }, void m());
out.b = new B(1, 2);
out.e = new (function () { this.e = 1; })(1, 2);
out.x = new (class { constructor() { this.x = 1; } })(1, 2);
out.d = new (function ({ value }) { this.value = value; })({ value: 1 }, 2, 3);
out.F = F;
out.C = C;

```
