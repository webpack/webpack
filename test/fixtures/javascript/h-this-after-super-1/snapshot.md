## tokenizes: tokens

```
export[0,6] class[7,12] name[13,14] extends[15,22] name[23,24] {[25,26] name[27,38] ([38,39] )[39,40] {[41,42] super[43,48] ([48,49] )[49,50] ;[50,51] name[52,55] ([55,56] )[56,57] ;[57,58] this[59,63] ;[63,64] }[65,66] }[67,68] export[69,75] class[76,81] name[82,83] extends[84,91] name[92,93] {[94,95] name[96,107] ([107,108] )[108,109] {[110,111] super[112,117] ([117,118] )[118,119] ,[119,120] this[121,125] .[125,126] name[126,127] =[128,129] num[130,131] ;[131,132] this[133,137] ;[137,138] }[139,140] }[141,142] comment[143,208|145,208|143,145]// export[209,215] class[216,221] name[222,223] extends[224,231] name[232,233] {[234,235] name[236,247] ([247,248] )[248,249] {[250,251] this[252,256] ;[256,257] super[258,263] ([263,264] )[264,265] ;[265,266] }[267,268] }[269,270] export[271,277] class[278,283] name[284,285] extends[286,293] name[294,295] {[296,297] name[298,309] ([309,310] )[310,311] {[312,313] if[314,316] ([317,318] name[318,319] )[319,320] super[321,326] ([326,327] )[327,328] ;[328,329] this[330,334] ;[334,335] }[336,337] }[338,339] end=340
```

## parses: tree

```
Program[0,340] sourceType="module"
  body[0]: ExportNamedDeclaration[0,68]
    declaration: ClassDeclaration[7,68]
      id: Identifier[13,14] name="A"
      superClass: Identifier[23,24] name="B"
      body: ClassBody[25,68]
        body: MethodDefinition[27,66] kind="constructor"
          key: Identifier[27,38] name="constructor"
          value: FunctionExpression[38,66]
            body: BlockStatement[41,66]
              body[0]: ExpressionStatement[43,51]
                expression: CallExpression[43,50]
                  callee: Super[43,48]
              body[1]: ExpressionStatement[52,58]
                expression: CallExpression[52,57]
                  callee: Identifier[52,55] name="foo"
              body[2]: ExpressionStatement[59,64]
                expression: ThisExpression[59,63]
  body[1]: ExportNamedDeclaration[69,142]
    declaration: ClassDeclaration[76,142]
      id: Identifier[82,83] name="C"
      superClass: Identifier[92,93] name="B"
      body: ClassBody[94,142]
        body: MethodDefinition[96,140] kind="constructor"
          key: Identifier[96,107] name="constructor"
          value: FunctionExpression[107,140]
            body: BlockStatement[110,140]
              body[0]: ExpressionStatement[112,132]
                expression: SequenceExpression[112,131]
                  expressions[0]: CallExpression[112,119]
                    callee: Super[112,117]
                  expressions[1]: AssignmentExpression[121,131] operator="="
                    left: MemberExpression[121,127]
                      object: ThisExpression[121,125]
                      property: Identifier[126,127] name="a"
                    right: Literal[130,131] value=1 raw="1"
              body[1]: ExpressionStatement[133,138]
                expression: ThisExpression[133,137]
  body[2]: ExportNamedDeclaration[209,270]
    declaration: ClassDeclaration[216,270]
      id: Identifier[222,223] name="D"
      superClass: Identifier[232,233] name="B"
      body: ClassBody[234,270]
        body: MethodDefinition[236,268] kind="constructor"
          key: Identifier[236,247] name="constructor"
          value: FunctionExpression[247,268]
            body: BlockStatement[250,268]
              body[0]: ExpressionStatement[252,257]
                expression: ThisExpression[252,256]
              body[1]: ExpressionStatement[258,266]
                expression: CallExpression[258,265]
                  callee: Super[258,263]
  body[3]: ExportNamedDeclaration[271,339]
    declaration: ClassDeclaration[278,339]
      id: Identifier[284,285] name="E"
      superClass: Identifier[294,295] name="B"
      body: ClassBody[296,339]
        body: MethodDefinition[298,337] kind="constructor"
          key: Identifier[298,309] name="constructor"
          value: FunctionExpression[309,337]
            body: BlockStatement[312,337]
              body[0]: IfStatement[314,329]
                test: Identifier[318,319] name="x"
                consequent: ExpressionStatement[321,329]
                  expression: CallExpression[321,328]
                    callee: Super[321,326]
              body[1]: ExpressionStatement[330,335]
                expression: ThisExpression[330,334]
```

## prints {"mode":"beautify"}: code

```
export class A extends B {
  constructor() {
    super();
    foo();
    this;
  }
}
export class C extends B {
  constructor() {
    super(), this.a = 1;
    this;
  }
}
export class D extends B {
  constructor() {
    this;
    super();
  }
}
export class E extends B {
  constructor() {
    if (x) super();
    this;
  }
}
```

## prints {"mode":"minify"}: code

```
export class A extends B{constructor(){super();foo();this}}export class C extends B{constructor(){super(),this.a=1;this}}export class D extends B{constructor(){this;super()}}export class E extends B{constructor(){if(x)super();this}}
```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"mangle":false,"module":true}: code

```
export class A extends B{constructor(){super(),foo()}}export class C extends B{constructor(){super(),this.a=1}}export class D extends B{constructor(){this,super()}}export class E extends B{constructor(){x&&super(),this}}
```

## prints {"mode":"copy"}: code

```
export class A extends B { constructor() { super(); foo(); this; } }
export class C extends B { constructor() { super(), this.a = 1; this; } }
// Before `super()`, or past one that may not run, `this` throws.
export class D extends B { constructor() { this; super(); } }
export class E extends B { constructor() { if (x) super(); this; } }

```
