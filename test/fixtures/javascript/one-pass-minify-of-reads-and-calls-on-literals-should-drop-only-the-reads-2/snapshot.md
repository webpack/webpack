## tokenizes: tokens

```
name[0,1] ([1,2] )[2,3] .[3,4] name[4,5] =[6,7] num[8,9] ;[9,10] name[11,12] ([12,13] )[13,14] .[14,15] name[15,16] ++/--[16,18] ;[18,19] delete[20,26] name[27,28] ([28,29] )[29,30] .[30,31] name[31,32] ;[32,33] name[34,35] ([35,36] )[36,37] .[37,38] name[38,39] ([39,40] )[40,41] ;[41,42] for[43,46] ([47,48] name[48,49] ([49,50] )[50,51] .[51,52] name[52,53] in[54,56] name[57,58] )[58,59] ;[59,60] ([61,62] name[62,63] _=[64,67] name[68,69] ([69,70] )[70,71] )[71,72] .[72,73] name[73,74] ;[74,75] ([76,77] name[77,78] ?[79,80] null[81,85] :[86,87] name[88,89] ([89,90] )[90,91] )[91,92] .[92,93] name[93,94] ;[94,95] ([96,97] name[97,98] =[99,100] null[101,105] )[105,106] .[106,107] name[107,108] ;[108,109] name[110,111] ([111,112] )[112,113] [[113,114] name[114,115] ([115,116] )[116,117] ][117,118] ;[118,119] name[120,121] ([121,122] )[122,123] ?.[123,125] name[125,126] ;[126,127] class[128,133] name[134,135] {[136,137] privateId[138,140|139,140]="p" ;[140,141] name[142,143] ([143,144] )[144,145] {[146,147] super[148,153] .[153,154] name[154,155] ;[155,156] this[157,161] .[161,162] privateId[162,164|163,164]="p" ;[164,165] name[166,167] ([167,168] )[168,169] .[169,170] name[170,171] .[171,172] name[172,173] ;[173,174] privateId[175,177|176,177]="p" in[178,180] [[181,182] name[182,183] ([183,184] )[184,185] ][185,186] ;[186,187] }[188,189] }[190,191] ([192,193] class[193,198] {[199,200] name[201,207] {[208,209] name[210,211] ([211,212] )[212,213] }[214,215] }[216,217] )[217,218] .[218,219] name[219,220] ;[220,221] ([222,223] {[223,224] name[225,226] :[226,227] name[228,229] ([229,230] )[230,231] }[232,233] )[233,234] .[234,235] name[235,236] ;[236,237] ([238,239] {[239,240] ...[241,244] name[244,245] }[246,247] )[247,248] .[248,249] name[249,250] ;[250,251] ([252,253] name[253,254] ||[255,257] name[258,259] )[259,260] .[260,261] name[261,262] ;[262,263] !/~[264,265] ([265,266] name[266,267] ||[268,270] name[271,272] )[272,273] .[273,274] name[274,275] ;[275,276] name[277,278] ([278,279] name[279,280] ([280,281] )[281,282] .[282,283] name[283,284] )[284,285] ;[285,286] end=287
```

## parses: tree

```
Program[0,287] sourceType="module"
  body[0]: ExpressionStatement[0,10]
    expression: AssignmentExpression[0,9] operator="="
      left: MemberExpression[0,5]
        object: CallExpression[0,3]
          callee: Identifier[0,1] name="x"
        property: Identifier[4,5] name="y"
      right: Literal[8,9] value=1 raw="1"
  body[1]: ExpressionStatement[11,19]
    expression: UpdateExpression[11,18] operator="++"
      argument: MemberExpression[11,16]
        object: CallExpression[11,14]
          callee: Identifier[11,12] name="x"
        property: Identifier[15,16] name="y"
  body[2]: ExpressionStatement[20,33]
    expression: UnaryExpression[20,32] prefix operator="delete"
      argument: MemberExpression[27,32]
        object: CallExpression[27,30]
          callee: Identifier[27,28] name="x"
        property: Identifier[31,32] name="y"
  body[3]: ExpressionStatement[34,42]
    expression: CallExpression[34,41]
      callee: MemberExpression[34,39]
        object: CallExpression[34,37]
          callee: Identifier[34,35] name="x"
        property: Identifier[38,39] name="y"
  body[4]: ForInStatement[43,60]
    left: MemberExpression[48,53]
      object: CallExpression[48,51]
        callee: Identifier[48,49] name="x"
      property: Identifier[52,53] name="y"
    right: Identifier[57,58] name="o"
    body: EmptyStatement[59,60]
  body[5]: ExpressionStatement[61,75]
    expression: MemberExpression[61,74]
      object: AssignmentExpression[62,71] operator="&&="
        left: Identifier[62,63] name="a"
        right: CallExpression[68,71]
          callee: Identifier[68,69] name="b"
      property: Identifier[73,74] name="c"
  body[6]: ExpressionStatement[76,95]
    expression: MemberExpression[76,94]
      object: ConditionalExpression[77,91]
        test: Identifier[77,78] name="a"
        consequent: Literal[81,85] raw="null"
        alternate: CallExpression[88,91]
          callee: Identifier[88,89] name="b"
      property: Identifier[93,94] name="c"
  body[7]: ExpressionStatement[96,109]
    expression: MemberExpression[96,108]
      object: AssignmentExpression[97,105] operator="="
        left: Identifier[97,98] name="a"
        right: Literal[101,105] raw="null"
      property: Identifier[107,108] name="b"
  body[8]: ExpressionStatement[110,119]
    expression: MemberExpression[110,118] computed
      object: CallExpression[110,113]
        callee: Identifier[110,111] name="x"
      property: CallExpression[114,117]
        callee: Identifier[114,115] name="y"
  body[9]: ExpressionStatement[120,127]
    expression: ChainExpression[120,126]
      expression: MemberExpression[120,126] optional
        object: CallExpression[120,123]
          callee: Identifier[120,121] name="x"
        property: Identifier[125,126] name="y"
  body[10]: ClassDeclaration[128,191]
    id: Identifier[134,135] name="A"
    body: ClassBody[136,191]
      body[0]: PropertyDefinition[138,141]
        key: PrivateIdentifier[138,140] name="p"
      body[1]: MethodDefinition[142,189] kind="method"
        key: Identifier[142,143] name="m"
        value: FunctionExpression[143,189]
          body: BlockStatement[146,189]
            body[0]: ExpressionStatement[148,156]
              expression: MemberExpression[148,155]
                object: Super[148,153]
                property: Identifier[154,155] name="x"
            body[1]: ExpressionStatement[157,165]
              expression: MemberExpression[157,164]
                object: ThisExpression[157,161]
                property: PrivateIdentifier[162,164] name="p"
            body[2]: ExpressionStatement[166,174]
              expression: MemberExpression[166,173]
                object: MemberExpression[166,171]
                  object: CallExpression[166,169]
                    callee: Identifier[166,167] name="x"
                  property: Identifier[170,171] name="y"
                property: Identifier[172,173] name="z"
            body[3]: ExpressionStatement[175,187]
              expression: BinaryExpression[175,186] operator="in"
                left: PrivateIdentifier[175,177] name="p"
                right: ArrayExpression[181,186]
                  elements: CallExpression[182,185]
                    callee: Identifier[182,183] name="f"
  body[11]: ExpressionStatement[192,221]
    expression: MemberExpression[192,220]
      object: ClassExpression[193,217]
        body: ClassBody[199,217]
          body: StaticBlock[201,215]
            body: ExpressionStatement[210,213]
              expression: CallExpression[210,213]
                callee: Identifier[210,211] name="f"
      property: Identifier[219,220] name="u"
  body[12]: ExpressionStatement[222,237]
    expression: MemberExpression[222,236]
      object: ObjectExpression[223,233]
        properties: Property[225,231] kind="init"
          key: Identifier[225,226] name="x"
          value: CallExpression[228,231]
            callee: Identifier[228,229] name="f"
      property: Identifier[235,236] name="u"
  body[13]: ExpressionStatement[238,251]
    expression: MemberExpression[238,250]
      object: ObjectExpression[239,247]
        properties: SpreadElement[241,245]
          argument: Identifier[244,245] name="w"
      property: Identifier[249,250] name="v"
  body[14]: ExpressionStatement[252,263]
    expression: MemberExpression[252,262]
      object: LogicalExpression[253,259] operator="||"
        left: Identifier[253,254] name="i"
        right: Identifier[258,259] name="j"
      property: Identifier[261,262] name="k"
  body[15]: ExpressionStatement[264,276]
    expression: UnaryExpression[264,275] prefix operator="!"
      argument: MemberExpression[265,275]
        object: LogicalExpression[266,272] operator="||"
          left: Identifier[266,267] name="i"
          right: Identifier[271,272] name="j"
        property: Identifier[274,275] name="k"
  body[16]: ExpressionStatement[277,286]
    expression: CallExpression[277,285]
      callee: Identifier[277,278] name="f"
      arguments: MemberExpression[279,284]
        object: CallExpression[279,282]
          callee: Identifier[279,280] name="x"
        property: Identifier[283,284] name="y"
```

## prints {"mode":"beautify"}: code

```
x().y = 1;
x().y++;
delete x().y;
x().y();
for (x().y in o) ;
(a &&= b()).c;
(a ? null : b()).c;
(a = null).b;
x()[y()];
x()?.y;
class A {
  #p;
  m() {
    super.x;
    this.#p;
    x().y.z;
    #p in [f()];
  }
}
(
  class {
    static {
      f();
    }
  }
).u;
({ x: f() }).u;
({ ...w }).v;
(i || j).k;
!(i || j).k;
f(x().y);
```

## prints {"mode":"minify"}: code

```
x().y=1;x().y++;delete x().y;x().y();for(x().y in o);(a&&=b()).c;(a?null:b()).c;(a=null).b;x()[y()];x()?.y;class A{#p;m(){super.x;this.#p;x().y.z;#p in[f()]}}(class{static{f()}}).u;({x:f()}).u;({...w}).v;(i||j).k;!(i||j).k;f(x().y);
```

## prints {"mode":"copy"}: code

```
x().y = 1; x().y++; delete x().y; x().y(); for (x().y in o); (a &&= b()).c; (a ? null : b()).c; (a = null).b; x()[y()]; x()?.y; class A { #p; m() { super.x; this.#p; x().y.z; #p in [f()]; } } (class { static { f() } }).u; ({ x: f() }).u; ({ ...w }).v; (i || j).k; !(i || j).k; f(x().y);

```

## prints {"mode":"minify","compress":{"pure_getters":true},"mangle":false}: code

```
x().y=1,x().y++,delete x().y,x().y();for(x().y in o);(a&&=b()).c,(a?null:b()).c,(a=null).b,x()[y()],x();class A{#p;m(){super.x,x(),#p in[f()]}}(class{static{f()}});f(),{...w},i||j,(i||j),f(x().y);
```

## prints {"mode":"minify","compress":{"pure_getters":true,"side_effects":false},"mangle":false}: code

```
x().y=1,x().y++,delete x().y,x().y();for(x().y in o);(a&&=b()).c,(a?null:b()).c,(a=null).b,x()[y()],x()?.y;class A{#p;m(){super.x,this.#p,x().y.z,#p in[f()]}}(class{static{f()}}).u;(void f());({...w}).v;(i||j).k,(i||j).k,f(x().y);
```

## prints {"mode":"minify","compress":{"side_effects":false},"mangle":false}: code

```
x().y=1,x().y++,delete x().y,x().y();for(x().y in o);(a&&=b()).c,(a?null:b()).c,(a=null).b,x()[y()],x()?.y;class A{#p;m(){super.x,this.#p,x().y.z,#p in[f()]}}(class{static{f()}}).u;(void f());({...w}).v;(i||j).k,(i||j).k,f(x().y);
```
