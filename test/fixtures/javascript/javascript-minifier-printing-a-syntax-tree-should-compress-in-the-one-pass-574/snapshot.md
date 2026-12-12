## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] return[13,19] void[20,24] name[25,28] ([28,29] )[29,30] }[30,31] function[31,39] name[40,41] ([41,42] )[42,43] {[43,44] name[44,45] ;[45,46] return[46,52] name[53,54] ,[54,55] void[55,59] num[60,61] }[61,62] function[62,70] name[71,72] ([72,73] )[73,74] {[74,75] if[75,77] ([77,78] name[78,79] )[79,80] return[80,86] void[87,91] name[92,93] ([93,94] )[94,95] ;[95,96] else[96,100] name[101,102] ([102,103] )[103,104] }[104,105] function[105,113] name[114,115] ([115,116] )[116,117] {[117,118] return[118,124] void[125,129] function[130,138] ([138,139] )[139,140] {[140,141] name[141,142] ([142,143] )[143,144] }[144,145] ([145,146] )[146,147] }[147,148] function[148,156] name[157,158] ([158,159] )[159,160] {[160,161] return[161,167] void[168,172] {[173,174] name[174,175] :[175,176] name[176,177] ([177,178] )[178,179] }[179,180] .[180,181] name[181,182] }[182,183] function[183,191] name[192,193] ([193,194] )[194,195] {[195,196] if[196,198] ([198,199] name[199,200] )[200,201] return[201,207] void[208,212] name[213,214] ([214,215] )[215,216] ;[216,217] return[217,223] void[224,228] name[229,230] ([230,231] )[231,232] }[232,233] function[233,241] name[242,243] ([243,244] )[244,245] {[245,246] return[246,252] name[253,254] ([254,255] )[255,256] ,[256,257] void[257,261] num[262,263] }[263,264] name[264,265] =[265,266] ([266,267] )[267,268] =>[268,270] {[270,271] return[271,277] void[278,282] name[283,284] ([284,285] )[285,286] }[286,287] ;[287,288] name[288,289] =[289,290] ([290,291] )[291,292] =>[292,294] {[294,295] name[295,296] ([296,297] )[297,298] ;[298,299] return[299,305] void[306,310] name[311,312] ([312,313] )[313,314] }[314,315] ;[315,316] class[316,321] name[322,323] {[323,324] name[324,325] ([325,326] )[326,327] {[327,328] return[328,334] void[335,339] name[340,341] ([341,342] )[342,343] }[343,344] }[344,345] end=345
```

## parses: tree

```
Program[0,345] sourceType="module"
  body[0]: FunctionDeclaration[0,31]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,31]
      body: ReturnStatement[13,30]
        argument: UnaryExpression[20,30] prefix operator="void"
          argument: CallExpression[25,30]
            callee: Identifier[25,28] name="foo"
  body[1]: FunctionDeclaration[31,62]
    id: Identifier[40,41] name="g"
    body: BlockStatement[43,62]
      body[0]: ExpressionStatement[44,46]
        expression: Identifier[44,45] name="b"
      body[1]: ReturnStatement[46,61]
        argument: SequenceExpression[53,61]
          expressions[0]: Identifier[53,54] name="a"
          expressions[1]: UnaryExpression[55,61] prefix operator="void"
            argument: Literal[60,61] value=0 raw="0"
  body[2]: FunctionDeclaration[62,105]
    id: Identifier[71,72] name="h"
    body: BlockStatement[74,105]
      body: IfStatement[75,104]
        test: Identifier[78,79] name="x"
        consequent: ReturnStatement[80,96]
          argument: UnaryExpression[87,95] prefix operator="void"
            argument: CallExpression[92,95]
              callee: Identifier[92,93] name="g"
        alternate: ExpressionStatement[101,104]
          expression: CallExpression[101,104]
            callee: Identifier[101,102] name="k"
  body[3]: FunctionDeclaration[105,148]
    id: Identifier[114,115] name="i"
    body: BlockStatement[117,148]
      body: ReturnStatement[118,147]
        argument: UnaryExpression[125,147] prefix operator="void"
          argument: CallExpression[130,147]
            callee: FunctionExpression[130,145]
              body: BlockStatement[140,145]
                body: ExpressionStatement[141,144]
                  expression: CallExpression[141,144]
                    callee: Identifier[141,142] name="g"
  body[4]: FunctionDeclaration[148,183]
    id: Identifier[157,158] name="j"
    body: BlockStatement[160,183]
      body: ReturnStatement[161,182]
        argument: UnaryExpression[168,182] prefix operator="void"
          argument: MemberExpression[173,182]
            object: ObjectExpression[173,180]
              properties: Property[174,179] kind="init"
                key: Identifier[174,175] name="a"
                value: CallExpression[176,179]
                  callee: Identifier[176,177] name="g"
            property: Identifier[181,182] name="a"
  body[5]: FunctionDeclaration[183,233]
    id: Identifier[192,193] name="k"
    body: BlockStatement[195,233]
      body[0]: IfStatement[196,217]
        test: Identifier[199,200] name="x"
        consequent: ReturnStatement[201,217]
          argument: UnaryExpression[208,216] prefix operator="void"
            argument: CallExpression[213,216]
              callee: Identifier[213,214] name="g"
      body[1]: ReturnStatement[217,232]
        argument: UnaryExpression[224,232] prefix operator="void"
          argument: CallExpression[229,232]
            callee: Identifier[229,230] name="h"
  body[6]: FunctionDeclaration[233,264]
    id: Identifier[242,243] name="l"
    body: BlockStatement[245,264]
      body: ReturnStatement[246,263]
        argument: SequenceExpression[253,263]
          expressions[0]: CallExpression[253,256]
            callee: Identifier[253,254] name="g"
          expressions[1]: UnaryExpression[257,263] prefix operator="void"
            argument: Literal[262,263] value=0 raw="0"
  body[7]: ExpressionStatement[264,288]
    expression: AssignmentExpression[264,287] operator="="
      left: Identifier[264,265] name="f"
      right: ArrowFunctionExpression[266,287]
        body: BlockStatement[270,287]
          body: ReturnStatement[271,286]
            argument: UnaryExpression[278,286] prefix operator="void"
              argument: CallExpression[283,286]
                callee: Identifier[283,284] name="g"
  body[8]: ExpressionStatement[288,316]
    expression: AssignmentExpression[288,315] operator="="
      left: Identifier[288,289] name="f"
      right: ArrowFunctionExpression[290,315]
        body: BlockStatement[294,315]
          body[0]: ExpressionStatement[295,299]
            expression: CallExpression[295,298]
              callee: Identifier[295,296] name="h"
          body[1]: ReturnStatement[299,314]
            argument: UnaryExpression[306,314] prefix operator="void"
              argument: CallExpression[311,314]
                callee: Identifier[311,312] name="g"
  body[9]: ClassDeclaration[316,345]
    id: Identifier[322,323] name="C"
    body: ClassBody[323,345]
      body: MethodDefinition[324,344] kind="method"
        key: Identifier[324,325] name="m"
        value: FunctionExpression[325,344]
          body: BlockStatement[327,344]
            body: ReturnStatement[328,343]
              argument: UnaryExpression[335,343] prefix operator="void"
                argument: CallExpression[340,343]
                  callee: Identifier[340,341] name="g"
```

## prints {"mode":"beautify"}: code

```
function f() {
  return void foo();
}
function g() {
  b;
  return a, void 0;
}
function h() {
  if (x) return void g(); else k();
}
function i() {
  return void function() {
    g();
  }();
}
function j() {
  return void { a: g() }.a;
}
function k() {
  if (x) return void g();
  return void h();
}
function l() {
  return g(), void 0;
}
f = () => void g();
f =
  () => {
    h();
    return void g();
  };
class C {
  m() {
    return void g();
  }
}
```

## prints {"mode":"minify"}: code

```
function f(){return void foo()}function g(){b;return a,void 0}function h(){if(x)return void g();else k()}function i(){return void function(){g()}()}function j(){return void{a:g()}.a}function k(){if(x)return void g();return void h()}function l(){return g(),void 0}f=()=>void g();f=()=>{h();return void g()};class C{m(){return void g()}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
function f(){foo()}function g(){b,a}function h(){if(x)return void g();k()}function i(){g()}function j(){({a:g()}.a)}function k(){return x?void g():void h()}function l(){g()}f=()=>void g(),f=()=>(h(),void g());class C{m(){g()}}
```

## prints {"mode":"copy"}: code

```
function f(){return void foo()}function g(){b;return a,void 0}function h(){if(x)return void g();else k()}function i(){return void function(){g()}()}function j(){return void {a:g()}.a}function k(){if(x)return void g();return void h()}function l(){return g(),void 0}f=()=>{return void g()};f=()=>{h();return void g()};class C{m(){return void g()}}
```
