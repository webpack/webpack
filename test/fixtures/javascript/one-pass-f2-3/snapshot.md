## tokenizes: tokens

```
new[0,3] class[4,9] {[10,11] }[11,12] ;[12,13] new[14,17] class[18,23] {[24,25] name[26,27] ([27,28] )[28,29] {[30,31] }[31,32] privateId[33,35|34,35]="p" ([35,36] )[36,37] {[38,39] }[39,40] name[41,47] name[48,49] =[50,51] num[52,53] ;[53,54] name[55,56] =[57,58] num[59,60] ;[60,61] name[62,73] ([73,74] name[74,75] )[75,76] {[77,78] }[78,79] }[80,81] ([81,82] num[82,83] ,[83,84] num[85,86] )[86,87] ;[87,88] new[89,92] class[93,98] {[99,100] [[101,102] name[102,103] ([103,104] )[104,105] ][105,106] ([106,107] )[107,108] {[109,110] }[110,111] }[112,113] ;[113,114] new[115,118] class[119,124] {[125,126] name[127,128] =[129,130] name[131,132] ([132,133] )[133,134] ;[134,135] }[136,137] ;[137,138] new[139,142] class[143,148] {[149,150] name[151,152] =[153,154] this[155,159] .[159,160] name[160,161] ;[161,162] name[163,166] name[167,168] ([168,169] )[169,170] {[171,172] return[173,179] name[180,181] ([181,182] )[182,183] ;[183,184] }[185,186] }[187,188] ;[188,189] new[190,193] class[194,199] {[200,201] name[202,203] =[204,205] ([206,207] )[207,208] =>[209,211] super[212,217] .[217,218] name[218,219] ;[219,220] }[221,222] ;[222,223] new[224,227] class[228,233] {[234,235] name[236,242] {[243,244] name[245,246] ([246,247] )[247,248] ;[248,249] }[250,251] }[252,253] ;[253,254] new[255,258] class[259,264] {[265,266] name[267,278] ([278,279] )[279,280] {[281,282] name[283,284] ([284,285] )[285,286] ;[286,287] }[288,289] }[290,291] ;[291,292] new[293,296] class[297,302] {[303,304] name[305,316] ([316,317] name[317,318] =[319,320] name[321,322] ([322,323] )[323,324] )[324,325] {[326,327] }[327,328] }[329,330] ;[330,331] new[332,335] class[336,341] extends[342,349] name[350,354] {[355,356] }[356,357] ;[357,358] new[359,362] class[363,368] {[369,370] }[370,371] ([371,372] name[372,373] ([373,374] )[374,375] )[375,376] ;[376,377] end=378
```

## parses: tree

```
Program[0,378] sourceType="module"
  body[0]: ExpressionStatement[0,13]
    expression: NewExpression[0,12]
      callee: ClassExpression[4,12]
        body: ClassBody[10,12]
  body[1]: ExpressionStatement[14,88]
    expression: NewExpression[14,87]
      callee: ClassExpression[18,81]
        body: ClassBody[24,81]
          body[0]: MethodDefinition[26,32] kind="method"
            key: Identifier[26,27] name="m"
            value: FunctionExpression[27,32]
              body: BlockStatement[30,32]
          body[1]: MethodDefinition[33,40] kind="method"
            key: PrivateIdentifier[33,35] name="p"
            value: FunctionExpression[35,40]
              body: BlockStatement[38,40]
          body[2]: PropertyDefinition[41,54] static
            key: Identifier[48,49] name="s"
            value: Literal[52,53] value=1 raw="1"
          body[3]: PropertyDefinition[55,61]
            key: Identifier[55,56] name="a"
            value: Literal[59,60] value=1 raw="1"
          body[4]: MethodDefinition[62,79] kind="constructor"
            key: Identifier[62,73] name="constructor"
            value: FunctionExpression[73,79]
              params: Identifier[74,75] name="x"
              body: BlockStatement[77,79]
      arguments[0]: Literal[82,83] value=1 raw="1"
      arguments[1]: Literal[85,86] value=2 raw="2"
  body[2]: ExpressionStatement[89,114]
    expression: NewExpression[89,113]
      callee: ClassExpression[93,113]
        body: ClassBody[99,113]
          body: MethodDefinition[101,111] computed kind="method"
            key: CallExpression[102,105]
              callee: Identifier[102,103] name="k"
            value: FunctionExpression[106,111]
              body: BlockStatement[109,111]
  body[3]: ExpressionStatement[115,138]
    expression: NewExpression[115,137]
      callee: ClassExpression[119,137]
        body: ClassBody[125,137]
          body: PropertyDefinition[127,135]
            key: Identifier[127,128] name="a"
            value: CallExpression[131,134]
              callee: Identifier[131,132] name="g"
  body[4]: ExpressionStatement[139,189]
    expression: NewExpression[139,188]
      callee: ClassExpression[143,188]
        body: ClassBody[149,188]
          body[0]: PropertyDefinition[151,162]
            key: Identifier[151,152] name="a"
            value: MemberExpression[155,161]
              object: ThisExpression[155,159]
              property: Identifier[160,161] name="b"
          body[1]: MethodDefinition[163,186] kind="get"
            key: Identifier[167,168] name="b"
            value: FunctionExpression[168,186]
              body: BlockStatement[171,186]
                body: ReturnStatement[173,184]
                  argument: CallExpression[180,183]
                    callee: Identifier[180,181] name="g"
  body[5]: ExpressionStatement[190,223]
    expression: NewExpression[190,222]
      callee: ClassExpression[194,222]
        body: ClassBody[200,222]
          body: PropertyDefinition[202,220]
            key: Identifier[202,203] name="a"
            value: ArrowFunctionExpression[206,219] expression
              body: MemberExpression[212,219]
                object: Super[212,217]
                property: Identifier[218,219] name="x"
  body[6]: ExpressionStatement[224,254]
    expression: NewExpression[224,253]
      callee: ClassExpression[228,253]
        body: ClassBody[234,253]
          body: StaticBlock[236,251]
            body: ExpressionStatement[245,249]
              expression: CallExpression[245,248]
                callee: Identifier[245,246] name="g"
  body[7]: ExpressionStatement[255,292]
    expression: NewExpression[255,291]
      callee: ClassExpression[259,291]
        body: ClassBody[265,291]
          body: MethodDefinition[267,289] kind="constructor"
            key: Identifier[267,278] name="constructor"
            value: FunctionExpression[278,289]
              body: BlockStatement[281,289]
                body: ExpressionStatement[283,287]
                  expression: CallExpression[283,286]
                    callee: Identifier[283,284] name="g"
  body[8]: ExpressionStatement[293,331]
    expression: NewExpression[293,330]
      callee: ClassExpression[297,330]
        body: ClassBody[303,330]
          body: MethodDefinition[305,328] kind="constructor"
            key: Identifier[305,316] name="constructor"
            value: FunctionExpression[316,328]
              params: AssignmentPattern[317,324]
                left: Identifier[317,318] name="x"
                right: CallExpression[321,324]
                  callee: Identifier[321,322] name="g"
              body: BlockStatement[326,328]
  body[9]: ExpressionStatement[332,358]
    expression: NewExpression[332,357]
      callee: ClassExpression[336,357]
        superClass: Identifier[350,354] name="Base"
        body: ClassBody[355,357]
  body[10]: ExpressionStatement[359,377]
    expression: NewExpression[359,376]
      callee: ClassExpression[363,371]
        body: ClassBody[369,371]
      arguments: CallExpression[372,375]
        callee: Identifier[372,373] name="g"
```

## prints {"mode":"beautify"}: code

```
new class {}();
new class {
  m() {}
  #p() {}
  static s=1;
  a=1;
  constructor(x) {}
}(1, 2);
new class {
  [k()]() {}
}();
new class {
  a=g();
}();
new class {
  a=this.b;
  get b() {
    return g();
  }
}();
new class {
  a=() => super.x;
}();
new class {
  static {
    g();
  }
}();
new class {
  constructor() {
    g();
  }
}();
new class {
  constructor(x = g()) {}
}();
new class extends Base {}();
new class {}(g());
```

## prints {"mode":"minify"}: code

```
new class{};new class{m(){}#p(){}static s=1;a=1;constructor(x){}}(1,2);new class{[k()](){}};new class{a=g()};new class{a=this.b;get b(){return g()}};new class{a=()=>super.x};new class{static{g()}};new class{constructor(){g()}};new class{constructor(x=g()){}};new class extends Base{};new class{}(g());
```

## prints {"mode":"minify","compress":{"ecma":2020,"toplevel":true},"ecma":2020,"mangle":false}: code

```
new class{[k()](){}},new class{a=g()},new class{a=this.b;get b(){return g()}},new class{a=()=>super.x},new class{static{g()}},new class{constructor(){g()}},new class{constructor(x=g()){}},new class extends Base{},g();
```

## prints {"mode":"copy"}: code

```
new class {};
new class { m() {} #p() {} static s = 1; a = 1; constructor(x) {} }(1, 2);
new class { [k()]() {} };
new class { a = g(); };
new class { a = this.b; get b() { return g(); } };
new class { a = () => super.x; };
new class { static { g(); } };
new class { constructor() { g(); } };
new class { constructor(x = g()) {} };
new class extends Base {};
new class {}(g());

```
