## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,21] ([21,22] )[22,23] {[24,25] }[25,26] name[27,28] ([28,29] )[29,30] {[31,32] }[32,33] }[34,35] class[36,41] name[42,43] {[44,45] name[46,57] ([57,58] ...[58,61] name[61,65] )[65,66] {[67,68] }[68,69] }[70,71] class[72,77] name[78,79] {[80,81] name[82,93] ([93,94] )[94,95] {[96,97] ;[98,99] }[100,101] }[102,103] class[104,109] name[110,111] extends[112,119] name[120,121] {[122,123] name[124,135] ([135,136] )[136,137] {[138,139] }[139,140] }[141,142] class[143,148] name[149,150] {[151,152] name[153,164] ([164,165] name[165,166] )[166,167] {[168,169] }[169,170] }[171,172] class[173,178] name[179,180] {[181,182] name[183,194] ([194,195] )[195,196] {[197,198] name[199,200] ([200,201] )[201,202] ;[202,203] }[204,205] }[206,207] class[208,213] name[214,215] {[216,217] name[218,229] ([229,230] ...[230,233] [[233,234] name[234,235] ][235,236] )[236,237] {[238,239] }[239,240] }[241,242] class[243,248] name[249,250] {[251,252] name[253,259] name[260,271] ([271,272] )[272,273] {[274,275] }[275,276] }[277,278] name[279,282] .[282,283] name[283,284] =[285,286] [[287,288] name[288,289] ,[289,290] name[291,292] ,[292,293] name[294,295] ,[295,296] name[297,298] ,[298,299] name[300,301] ,[301,302] name[303,304] ,[304,305] name[306,307] ,[307,308] name[309,310] ][310,311] ;[311,312] end=313
```

## parses: tree

```
Program[0,313] sourceType="module"
  body[0]: ClassDeclaration[0,35]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,35]
      body[0]: MethodDefinition[10,26] kind="constructor"
        key: Identifier[10,21] name="constructor"
        value: FunctionExpression[21,26]
          body: BlockStatement[24,26]
      body[1]: MethodDefinition[27,33] kind="method"
        key: Identifier[27,28] name="m"
        value: FunctionExpression[28,33]
          body: BlockStatement[31,33]
  body[1]: ClassDeclaration[36,71]
    id: Identifier[42,43] name="B"
    body: ClassBody[44,71]
      body: MethodDefinition[46,69] kind="constructor"
        key: Identifier[46,57] name="constructor"
        value: FunctionExpression[57,69]
          params: RestElement[58,65]
            argument: Identifier[61,65] name="args"
          body: BlockStatement[67,69]
  body[2]: ClassDeclaration[72,103]
    id: Identifier[78,79] name="C"
    body: ClassBody[80,103]
      body: MethodDefinition[82,101] kind="constructor"
        key: Identifier[82,93] name="constructor"
        value: FunctionExpression[93,101]
          body: BlockStatement[96,101]
            body: EmptyStatement[98,99]
  body[3]: ClassDeclaration[104,142]
    id: Identifier[110,111] name="D"
    superClass: Identifier[120,121] name="A"
    body: ClassBody[122,142]
      body: MethodDefinition[124,140] kind="constructor"
        key: Identifier[124,135] name="constructor"
        value: FunctionExpression[135,140]
          body: BlockStatement[138,140]
  body[4]: ClassDeclaration[143,172]
    id: Identifier[149,150] name="E"
    body: ClassBody[151,172]
      body: MethodDefinition[153,170] kind="constructor"
        key: Identifier[153,164] name="constructor"
        value: FunctionExpression[164,170]
          params: Identifier[165,166] name="a"
          body: BlockStatement[168,170]
  body[5]: ClassDeclaration[173,207]
    id: Identifier[179,180] name="F"
    body: ClassBody[181,207]
      body: MethodDefinition[183,205] kind="constructor"
        key: Identifier[183,194] name="constructor"
        value: FunctionExpression[194,205]
          body: BlockStatement[197,205]
            body: ExpressionStatement[199,203]
              expression: CallExpression[199,202]
                callee: Identifier[199,200] name="g"
  body[6]: ClassDeclaration[208,242]
    id: Identifier[214,215] name="G"
    body: ClassBody[216,242]
      body: MethodDefinition[218,240] kind="constructor"
        key: Identifier[218,229] name="constructor"
        value: FunctionExpression[229,240]
          params: RestElement[230,236]
            argument: ArrayPattern[233,236]
              elements: Identifier[234,235] name="a"
          body: BlockStatement[238,240]
  body[7]: ClassDeclaration[243,278]
    id: Identifier[249,250] name="H"
    body: ClassBody[251,278]
      body: MethodDefinition[253,276] static kind="method"
        key: Identifier[260,271] name="constructor"
        value: FunctionExpression[271,276]
          body: BlockStatement[274,276]
  body[8]: ExpressionStatement[279,312]
    expression: AssignmentExpression[279,311] operator="="
      left: MemberExpression[279,284]
        object: Identifier[279,282] name="out"
        property: Identifier[283,284] name="l"
      right: ArrayExpression[287,311]
        elements[0]: Identifier[288,289] name="A"
        elements[1]: Identifier[291,292] name="B"
        elements[2]: Identifier[294,295] name="C"
        elements[3]: Identifier[297,298] name="D"
        elements[4]: Identifier[300,301] name="E"
        elements[5]: Identifier[303,304] name="F"
        elements[6]: Identifier[306,307] name="G"
        elements[7]: Identifier[309,310] name="H"
```

## prints {"mode":"beautify"}: code

```
class A {
  constructor() {}
  m() {}
}
class B {
  constructor(...args) {}
}
class C {
  constructor() {}
}
class D extends A {
  constructor() {}
}
class E {
  constructor(a) {}
}
class F {
  constructor() {
    g();
  }
}
class G {
  constructor(...[a]) {}
}
class H {
  static constructor() {}
}
out.l = [A, B, C, D, E, F, G, H];
```

## prints {"mode":"minify"}: code

```
class A{constructor(){}m(){}}class B{constructor(...args){}}class C{constructor(){}}class D extends A{constructor(){}}class E{constructor(a){}}class F{constructor(){g()}}class G{constructor(...[a]){}}class H{static constructor(){}}out.l=[A,B,C,D,E,F,G,H];
```

## prints {"mode":"minify","compress":{"ecma":2020,"toplevel":true},"ecma":2020,"mangle":false}: code

```
class A{m(){}}class B{}class C{}class D extends A{constructor(){}}out.l=[A,B,C,D,class{constructor(a){}},class{constructor(){g()}},class{constructor(...[a]){}},class{static constructor(){}}];
```

## prints {"mode":"copy"}: code

```
class A { constructor() {} m() {} }
class B { constructor(...args) {} }
class C { constructor() { ; } }
class D extends A { constructor() {} }
class E { constructor(a) {} }
class F { constructor() { g(); } }
class G { constructor(...[a]) {} }
class H { static constructor() {} }
out.l = [A, B, C, D, E, F, G, H];

```
