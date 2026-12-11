## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[14,15] )[15,16] {[17,18] this[19,23] .[23,24] name[24,25] =[26,27] name[28,29] ;[29,30] }[31,32] function[33,41] name[42,43] ([43,44] ...[44,47] name[47,48] )[48,49] {[50,51] this[52,56] .[56,57] name[57,58] =[59,60] name[61,62] ;[62,63] }[64,65] function[66,74] name[75,76] ([76,77] name[77,78] =[79,80] name[81,90] [[90,91] num[91,92] ][92,93] )[93,94] {[95,96] this[97,101] .[101,102] name[102,103] =[104,105] name[106,107] ;[107,108] }[109,110] class[111,116] name[117,118] extends[119,126] name[127,128] {[129,130] }[130,131] class[132,137] name[138,139] {[140,141] name[142,153] ([153,154] )[154,155] {[156,157] this[158,162] .[162,163] name[163,164] =[165,166] name[167,176] .[176,177] name[177,183] ;[183,184] }[185,186] }[187,188] name[189,192] .[192,193] name[193,194] =[195,196] new[197,200] name[201,202] ([202,203] num[203,204] ,[204,205] num[206,207] ,[207,208] num[209,210] )[210,211] ;[211,212] name[213,216] .[216,217] name[217,218] =[219,220] new[221,224] name[225,226] ([226,227] num[227,228] ,[228,229] num[230,231] )[231,232] ;[232,233] name[234,237] .[237,238] name[238,239] =[240,241] new[242,245] name[246,247] ([247,248] void[248,252] num[253,254] ,[254,255] num[256,257] )[257,258] ;[258,259] name[260,263] .[263,264] name[264,265] =[266,267] new[268,271] name[272,273] ([273,274] num[274,275] ,[275,276] num[277,278] )[278,279] ;[279,280] name[281,284] .[284,285] name[285,286] =[287,288] new[289,292] name[293,294] ([294,295] num[295,296] ,[296,297] num[298,299] )[299,300] ;[300,301] name[302,305] .[305,306] name[306,307] =[308,309] new[310,313] ([314,315] class[315,320] {[321,322] name[323,334] ([334,335] )[335,336] {[337,338] this[339,343] .[343,344] name[344,345] =[346,347] ([348,349] )[349,350] =>[351,353] name[354,363] ;[363,364] }[365,366] }[367,368] )[368,369] ([369,370] num[370,371] ,[371,372] num[373,374] )[374,375] ;[375,376] name[377,380] .[380,381] name[381,382] =[383,384] new[385,388] name[389,390] ([390,391] ...[391,394] name[394,395] ,[395,396] num[397,398] )[398,399] ;[399,400] name[401,404] .[404,405] name[405,406] =[407,408] name[409,410] ;[410,411] name[412,415] .[415,416] name[416,417] =[418,419] name[420,421] ;[421,422] name[423,426] .[426,427] name[427,428] =[429,430] name[431,432] ;[432,433] name[434,437] .[437,438] name[438,439] =[440,441] name[442,443] ;[443,444] name[445,448] .[448,449] name[449,450] =[451,452] name[453,454] ;[454,455] end=456
```

## parses: tree

```
Program[0,456] sourceType="module"
  body[0]: FunctionDeclaration[0,32]
    id: Identifier[9,10] name="A"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[14,15] name="b"
    body: BlockStatement[17,32]
      body: ExpressionStatement[19,30]
        expression: AssignmentExpression[19,29] operator="="
          left: MemberExpression[19,25]
            object: ThisExpression[19,23]
            property: Identifier[24,25] name="a"
          right: Identifier[28,29] name="a"
  body[1]: FunctionDeclaration[33,65]
    id: Identifier[42,43] name="R"
    params: RestElement[44,48]
      argument: Identifier[47,48] name="r"
    body: BlockStatement[50,65]
      body: ExpressionStatement[52,63]
        expression: AssignmentExpression[52,62] operator="="
          left: MemberExpression[52,58]
            object: ThisExpression[52,56]
            property: Identifier[57,58] name="r"
          right: Identifier[61,62] name="r"
  body[2]: FunctionDeclaration[66,110]
    id: Identifier[75,76] name="D"
    params: AssignmentPattern[77,93]
      left: Identifier[77,78] name="a"
      right: MemberExpression[81,93] computed
        object: Identifier[81,90] name="arguments"
        property: Literal[91,92] value=1 raw="1"
    body: BlockStatement[95,110]
      body: ExpressionStatement[97,108]
        expression: AssignmentExpression[97,107] operator="="
          left: MemberExpression[97,103]
            object: ThisExpression[97,101]
            property: Identifier[102,103] name="a"
          right: Identifier[106,107] name="a"
  body[3]: ClassDeclaration[111,131]
    id: Identifier[117,118] name="P"
    superClass: Identifier[127,128] name="Q"
    body: ClassBody[129,131]
  body[4]: ClassDeclaration[132,188]
    id: Identifier[138,139] name="S"
    body: ClassBody[140,188]
      body: MethodDefinition[142,186] kind="constructor"
        key: Identifier[142,153] name="constructor"
        value: FunctionExpression[153,186]
          body: BlockStatement[156,186]
            body: ExpressionStatement[158,184]
              expression: AssignmentExpression[158,183] operator="="
                left: MemberExpression[158,164]
                  object: ThisExpression[158,162]
                  property: Identifier[163,164] name="n"
                right: MemberExpression[167,183]
                  object: Identifier[167,176] name="arguments"
                  property: Identifier[177,183] name="length"
  body[5]: ExpressionStatement[189,212]
    expression: AssignmentExpression[189,211] operator="="
      left: MemberExpression[189,194]
        object: Identifier[189,192] name="out"
        property: Identifier[193,194] name="a"
      right: NewExpression[197,211]
        callee: Identifier[201,202] name="A"
        arguments[0]: Literal[203,204] value=1 raw="1"
        arguments[1]: Literal[206,207] value=2 raw="2"
        arguments[2]: Literal[209,210] value=3 raw="3"
  body[6]: ExpressionStatement[213,233]
    expression: AssignmentExpression[213,232] operator="="
      left: MemberExpression[213,218]
        object: Identifier[213,216] name="out"
        property: Identifier[217,218] name="r"
      right: NewExpression[221,232]
        callee: Identifier[225,226] name="R"
        arguments[0]: Literal[227,228] value=1 raw="1"
        arguments[1]: Literal[230,231] value=2 raw="2"
  body[7]: ExpressionStatement[234,259]
    expression: AssignmentExpression[234,258] operator="="
      left: MemberExpression[234,239]
        object: Identifier[234,237] name="out"
        property: Identifier[238,239] name="d"
      right: NewExpression[242,258]
        callee: Identifier[246,247] name="D"
        arguments[0]: UnaryExpression[248,254] prefix operator="void"
          argument: Literal[253,254] value=0 raw="0"
        arguments[1]: Literal[256,257] value=2 raw="2"
  body[8]: ExpressionStatement[260,280]
    expression: AssignmentExpression[260,279] operator="="
      left: MemberExpression[260,265]
        object: Identifier[260,263] name="out"
        property: Identifier[264,265] name="p"
      right: NewExpression[268,279]
        callee: Identifier[272,273] name="P"
        arguments[0]: Literal[274,275] value=1 raw="1"
        arguments[1]: Literal[277,278] value=2 raw="2"
  body[9]: ExpressionStatement[281,301]
    expression: AssignmentExpression[281,300] operator="="
      left: MemberExpression[281,286]
        object: Identifier[281,284] name="out"
        property: Identifier[285,286] name="s"
      right: NewExpression[289,300]
        callee: Identifier[293,294] name="S"
        arguments[0]: Literal[295,296] value=1 raw="1"
        arguments[1]: Literal[298,299] value=2 raw="2"
  body[10]: ExpressionStatement[302,376]
    expression: AssignmentExpression[302,375] operator="="
      left: MemberExpression[302,307]
        object: Identifier[302,305] name="out"
        property: Identifier[306,307] name="l"
      right: NewExpression[310,375]
        callee: ClassExpression[315,368]
          body: ClassBody[321,368]
            body: MethodDefinition[323,366] kind="constructor"
              key: Identifier[323,334] name="constructor"
              value: FunctionExpression[334,366]
                body: BlockStatement[337,366]
                  body: ExpressionStatement[339,364]
                    expression: AssignmentExpression[339,363] operator="="
                      left: MemberExpression[339,345]
                        object: ThisExpression[339,343]
                        property: Identifier[344,345] name="f"
                      right: ArrowFunctionExpression[348,363] expression
                        body: Identifier[354,363] name="arguments"
        arguments[0]: Literal[370,371] value=1 raw="1"
        arguments[1]: Literal[373,374] value=2 raw="2"
  body[11]: ExpressionStatement[377,400]
    expression: AssignmentExpression[377,399] operator="="
      left: MemberExpression[377,382]
        object: Identifier[377,380] name="out"
        property: Identifier[381,382] name="u"
      right: NewExpression[385,399]
        callee: Identifier[389,390] name="A"
        arguments[0]: SpreadElement[391,395]
          argument: Identifier[394,395] name="v"
        arguments[1]: Literal[397,398] value=1 raw="1"
  body[12]: ExpressionStatement[401,411]
    expression: AssignmentExpression[401,410] operator="="
      left: MemberExpression[401,406]
        object: Identifier[401,404] name="out"
        property: Identifier[405,406] name="A"
      right: Identifier[409,410] name="A"
  body[13]: ExpressionStatement[412,422]
    expression: AssignmentExpression[412,421] operator="="
      left: MemberExpression[412,417]
        object: Identifier[412,415] name="out"
        property: Identifier[416,417] name="R"
      right: Identifier[420,421] name="R"
  body[14]: ExpressionStatement[423,433]
    expression: AssignmentExpression[423,432] operator="="
      left: MemberExpression[423,428]
        object: Identifier[423,426] name="out"
        property: Identifier[427,428] name="D"
      right: Identifier[431,432] name="D"
  body[15]: ExpressionStatement[434,444]
    expression: AssignmentExpression[434,443] operator="="
      left: MemberExpression[434,439]
        object: Identifier[434,437] name="out"
        property: Identifier[438,439] name="P"
      right: Identifier[442,443] name="P"
  body[16]: ExpressionStatement[445,455]
    expression: AssignmentExpression[445,454] operator="="
      left: MemberExpression[445,450]
        object: Identifier[445,448] name="out"
        property: Identifier[449,450] name="S"
      right: Identifier[453,454] name="S"
```

## prints {"mode":"beautify"}: code

```
function A(a, b) {
  this.a = a;
}
function R(...r) {
  this.r = r;
}
function D(a = arguments[1]) {
  this.a = a;
}
class P extends Q {}
class S {
  constructor() {
    this.n = arguments.length;
  }
}
out.a = new A(1, 2, 3);
out.r = new R(1, 2);
out.d = new D(void 0, 2);
out.p = new P(1, 2);
out.s = new S(1, 2);
out.l =
  new class {
    constructor() {
      this.f = () => arguments;
    }
  }(1, 2);
out.u = new A(...v, 1);
out.A = A;
out.R = R;
out.D = D;
out.P = P;
out.S = S;
```

## prints {"mode":"minify"}: code

```
function A(a,b){this.a=a}function R(...r){this.r=r}function D(a=arguments[1]){this.a=a}class P extends Q{}class S{constructor(){this.n=arguments.length}}out.a=new A(1,2,3);out.r=new R(1,2);out.d=new D(void 0,2);out.p=new P(1,2);out.s=new S(1,2);out.l=new class{constructor(){this.f=()=>arguments}}(1,2);out.u=new A(...v,1);out.A=A;out.R=R;out.D=D;out.P=P;out.S=S;
```

## prints {"mode":"minify","compress":{"ecma":2020,"toplevel":true},"ecma":2020,"mangle":false}: code

```
function A(a,b){this.a=a}function R(...r){this.r=r}function D(a=arguments[1]){this.a=a}class P extends Q{}class S{constructor(){this.n=arguments.length}}out.a=new A(1,2),out.r=new R(1,2),out.d=new D(void 0,2),out.p=new P(1,2),out.s=new S(1,2),out.l=new class{constructor(){this.f=()=>arguments}}(1,2),out.u=new A(...v,1),out.A=A,out.R=R,out.D=D,out.P=P,out.S=S;
```

## prints {"mode":"copy"}: code

```
function A(a, b) { this.a = a; }
function R(...r) { this.r = r; }
function D(a = arguments[1]) { this.a = a; }
class P extends Q {}
class S { constructor() { this.n = arguments.length; } }
out.a = new A(1, 2, 3);
out.r = new R(1, 2);
out.d = new D(void 0, 2);
out.p = new P(1, 2);
out.s = new S(1, 2);
out.l = new (class { constructor() { this.f = () => arguments; } })(1, 2);
out.u = new A(...v, 1);
out.A = A; out.R = R; out.D = D; out.P = P; out.S = S;

```
