## tokenizes: tokens

```
class[0,5] name[6,10] {[11,12] name[13,24] ([24,25] name[25,26] )[26,27] {[28,29] this[30,34] .[34,35] name[35,41] =[42,43] name[44,45] ;[45,46] }[47,48] name[49,52] name[53,61] ([61,62] )[62,63] {[64,65] return[66,72] this[73,77] .[77,78] name[78,84] *[85,86] num[87,88] ;[88,89] }[90,91] name[92,95] name[96,104] ([104,105] name[105,106] )[106,107] {[108,109] this[110,114] .[114,115] name[115,121] =[122,123] name[124,125] /[126,127] num[128,129] ;[129,130] }[131,132] name[133,140] ([140,141] )[141,142] {[143,144] return[145,151] this[152,156] .[156,157] name[157,163] +/-[164,165] num[166,167] ;[167,168] }[169,170] name[171,177] name[178,185] ([185,186] name[186,187] )[187,188] {[189,190] return[191,197] new[198,201] name[202,206] ([206,207] name[207,208] )[208,209] ;[209,210] }[211,212] }[213,214] class[215,220] name[221,226] extends[227,234] name[235,239] {[240,241] name[242,248] =[249,250] num[251,252] ;[252,253] name[254,260] name[261,267] =[268,269] num[270,271] ;[271,272] [[273,274] string[274,285|275,284]="zComputed" ][285,286] ([286,287] )[287,288] {[289,290] return[291,297] this[298,302] .[302,303] name[303,309] ;[309,310] }[311,312] privateId[313,321|314,321]="zSecret" =[322,323] num[324,325] ;[325,326] name[327,330] name[331,336] ([336,337] )[337,338] {[339,340] return[341,347] this[348,352] .[352,353] privateId[353,361|354,361]="zSecret" +/-[362,363] this[364,368] .[368,369] name[369,375] ;[375,376] }[377,378] }[379,380] const[381,386] name[387,388] =[389,390] new[391,394] name[395,400] ([400,401] num[401,402] )[402,403] ;[403,404] name[405,406] .[406,407] name[407,415] =[416,417] num[418,420] ;[420,421] name[422,429] .[429,430] name[430,433] ([433,434] name[434,435] .[435,436] name[436,442] ,[442,443] name[444,445] .[445,446] name[446,454] ,[454,455] name[456,457] .[457,458] name[458,465] ([465,466] )[466,467] ,[467,468] name[469,470] .[470,471] name[471,480] ([480,481] )[481,482] ,[482,483] name[484,489] .[489,490] name[490,496] ,[496,497] name[498,502] .[502,503] name[503,510] ([510,511] num[511,512] )[512,513] .[513,514] name[514,521] ([521,522] )[522,523] ,[523,524] name[525,526] .[526,527] name[527,532] )[532,533] ;[533,534] end=534
```

## parses: tree

```
Program[0,534] sourceType="module"
  body[0]: ClassDeclaration[0,214]
    id: Identifier[6,10] name="Base"
    body: ClassBody[11,214]
      body[0]: MethodDefinition[13,48] kind="constructor"
        key: Identifier[13,24] name="constructor"
        value: FunctionExpression[24,48]
          params: Identifier[25,26] name="v"
          body: BlockStatement[28,48]
            body: ExpressionStatement[30,46]
              expression: AssignmentExpression[30,45] operator="="
                left: MemberExpression[30,41]
                  object: ThisExpression[30,34]
                  property: Identifier[35,41] name="zValue"
                right: Identifier[44,45] name="v"
      body[1]: MethodDefinition[49,91] kind="get"
        key: Identifier[53,61] name="zDoubled"
        value: FunctionExpression[61,91]
          body: BlockStatement[64,91]
            body: ReturnStatement[66,89]
              argument: BinaryExpression[73,88] operator="*"
                left: MemberExpression[73,84]
                  object: ThisExpression[73,77]
                  property: Identifier[78,84] name="zValue"
                right: Literal[87,88] value=2 raw="2"
      body[2]: MethodDefinition[92,132] kind="set"
        key: Identifier[96,104] name="zDoubled"
        value: FunctionExpression[104,132]
          params: Identifier[105,106] name="v"
          body: BlockStatement[108,132]
            body: ExpressionStatement[110,130]
              expression: AssignmentExpression[110,129] operator="="
                left: MemberExpression[110,121]
                  object: ThisExpression[110,114]
                  property: Identifier[115,121] name="zValue"
                right: BinaryExpression[124,129] operator="/"
                  left: Identifier[124,125] name="v"
                  right: Literal[128,129] value=2 raw="2"
      body[3]: MethodDefinition[133,170] kind="method"
        key: Identifier[133,140] name="zMethod"
        value: FunctionExpression[140,170]
          body: BlockStatement[143,170]
            body: ReturnStatement[145,168]
              argument: BinaryExpression[152,167] operator="+"
                left: MemberExpression[152,163]
                  object: ThisExpression[152,156]
                  property: Identifier[157,163] name="zValue"
                right: Literal[166,167] value=1 raw="1"
      body[4]: MethodDefinition[171,212] static kind="method"
        key: Identifier[178,185] name="zCreate"
        value: FunctionExpression[185,212]
          params: Identifier[186,187] name="v"
          body: BlockStatement[189,212]
            body: ReturnStatement[191,210]
              argument: NewExpression[198,209]
                callee: Identifier[202,206] name="Base"
                arguments: Identifier[207,208] name="v"
  body[1]: ClassDeclaration[215,380]
    id: Identifier[221,226] name="Child"
    superClass: Identifier[235,239] name="Base"
    body: ClassBody[240,380]
      body[0]: PropertyDefinition[242,253]
        key: Identifier[242,248] name="zField"
        value: Literal[251,252] value=3 raw="3"
      body[1]: PropertyDefinition[254,272] static
        key: Identifier[261,267] name="zCount"
        value: Literal[270,271] value=0 raw="0"
      body[2]: MethodDefinition[273,312] computed kind="method"
        key: Literal[274,285] value="zComputed" raw="\"zComputed\""
        value: FunctionExpression[286,312]
          body: BlockStatement[289,312]
            body: ReturnStatement[291,310]
              argument: MemberExpression[298,309]
                object: ThisExpression[298,302]
                property: Identifier[303,309] name="zField"
      body[3]: PropertyDefinition[313,326]
        key: PrivateIdentifier[313,321] name="zSecret"
        value: Literal[324,325] value=4 raw="4"
      body[4]: MethodDefinition[327,378] kind="get"
        key: Identifier[331,336] name="zBoth"
        value: FunctionExpression[336,378]
          body: BlockStatement[339,378]
            body: ReturnStatement[341,376]
              argument: BinaryExpression[348,375] operator="+"
                left: MemberExpression[348,361]
                  object: ThisExpression[348,352]
                  property: PrivateIdentifier[353,361] name="zSecret"
                right: MemberExpression[364,375]
                  object: ThisExpression[364,368]
                  property: Identifier[369,375] name="zField"
  body[2]: VariableDeclaration[381,404] kind="const"
    declarations: VariableDeclarator[387,403]
      id: Identifier[387,388] name="c"
      init: NewExpression[391,403]
        callee: Identifier[395,400] name="Child"
        arguments: Literal[401,402] value=4 raw="4"
  body[3]: ExpressionStatement[405,421]
    expression: AssignmentExpression[405,420] operator="="
      left: MemberExpression[405,415]
        object: Identifier[405,406] name="c"
        property: Identifier[407,415] name="zDoubled"
      right: Literal[418,420] value=20 raw="20"
  body[4]: ExpressionStatement[422,534]
    expression: CallExpression[422,533]
      callee: MemberExpression[422,433]
        object: Identifier[422,429] name="console"
        property: Identifier[430,433] name="log"
      arguments[0]: MemberExpression[434,442]
        object: Identifier[434,435] name="c"
        property: Identifier[436,442] name="zValue"
      arguments[1]: MemberExpression[444,454]
        object: Identifier[444,445] name="c"
        property: Identifier[446,454] name="zDoubled"
      arguments[2]: CallExpression[456,467]
        callee: MemberExpression[456,465]
          object: Identifier[456,457] name="c"
          property: Identifier[458,465] name="zMethod"
      arguments[3]: CallExpression[469,482]
        callee: MemberExpression[469,480]
          object: Identifier[469,470] name="c"
          property: Identifier[471,480] name="zComputed"
      arguments[4]: MemberExpression[484,496]
        object: Identifier[484,489] name="Child"
        property: Identifier[490,496] name="zCount"
      arguments[5]: CallExpression[498,523]
        callee: MemberExpression[498,521]
          object: CallExpression[498,513]
            callee: MemberExpression[498,510]
              object: Identifier[498,502] name="Base"
              property: Identifier[503,510] name="zCreate"
            arguments: Literal[511,512] value=2 raw="2"
          property: Identifier[514,521] name="zMethod"
      arguments[6]: MemberExpression[525,532]
        object: Identifier[525,526] name="c"
        property: Identifier[527,532] name="zBoth"
```

## prints {"mode":"beautify"}: code

```
class Base {
  constructor(v) {
    this.zValue = v;
  }
  get zDoubled() {
    return this.zValue * 2;
  }
  set zDoubled(v) {
    this.zValue = v / 2;
  }
  zMethod() {
    return this.zValue + 1;
  }
  static zCreate(v) {
    return new Base(v);
  }
}
class Child extends Base {
  zField=3;
  static zCount=0;
  ["zComputed"]() {
    return this.zField;
  }
  #zSecret=4;
  get zBoth() {
    return this.#zSecret + this.zField;
  }
}
const c = new Child(4);
c.zDoubled = 20;
console.log(
  c.zValue,
  c.zDoubled,
  c.zMethod(),
  c.zComputed(),
  Child.zCount,
  Base.zCreate(2).zMethod(),
  c.zBoth
);
```

## prints {"mode":"minify"}: code

```
class Base{constructor(v){this.zValue=v}get zDoubled(){return this.zValue*2}set zDoubled(v){this.zValue=v/2}zMethod(){return this.zValue+1}static zCreate(v){return new Base(v)}}class Child extends Base{zField=3;static zCount=0;["zComputed"](){return this.zField}#zSecret=4;get zBoth(){return this.#zSecret+this.zField}}const c=new Child(4);c.zDoubled=20;console.log(c.zValue,c.zDoubled,c.zMethod(),c.zComputed(),Child.zCount,Base.zCreate(2).zMethod(),c.zBoth);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"cache":{"props":{}}}}}: code

```
class Base{constructor(e){this.o=e}get u(){return this.o*2}set u(e){this.o=e/2}i(){return this.o+1}static C(e){return new Base(e)}}class Child extends Base{v=3;static B=0;["V"](){return this.v}#e=4;get D(){return this.#e+this.v}}const c=new Child(4);c.u=20,console.log(c.o,c.u,c.i(),c.V(),Child.B,Base.C(2).i(),c.D);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"keep_quoted":true,"cache":{"props":{}}}}}: code

```
class Base{constructor(e){this.o=e}get u(){return this.o*2}set u(e){this.o=e/2}i(){return this.o+1}static C(e){return new Base(e)}}class Child extends Base{v=3;static B=0;["zComputed"](){return this.v}#e=4;get V(){return this.#e+this.v}}const c=new Child(4);c.u=20,console.log(c.o,c.u,c.i(),c.zComputed(),Child.B,Base.C(2).i(),c.V);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"reserved":["zAlpha","zValue"],"cache":{"props":{}}}}}: code

```
class Base{constructor(e){this.zValue=e}get o(){return this.zValue*2}set o(e){this.zValue=e/2}u(){return this.zValue+1}static i(e){return new Base(e)}}class Child extends Base{C=3;static v=0;["B"](){return this.C}#e=4;get V(){return this.#e+this.C}}const c=new Child(4);c.o=20,console.log(c.zValue,c.o,c.u(),c.B(),Child.v,Base.i(2).u(),c.V);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"regex":"^(zAlpha|zLit|zValue)$","cache":{"props":{}}}}}: code

```
class Base{constructor(e){this.o=e}get zDoubled(){return this.o*2}set zDoubled(e){this.o=e/2}zMethod(){return this.o+1}static zCreate(e){return new Base(e)}}class Child extends Base{zField=3;static zCount=0;["zComputed"](){return this.zField}#e=4;get zBoth(){return this.#e+this.zField}}const c=new Child(4);c.zDoubled=20,console.log(c.o,c.zDoubled,c.zMethod(),c.zComputed(),Child.zCount,Base.zCreate(2).zMethod(),c.zBoth);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"debug":true,"cache":{"props":{}}}}}: code

```
class Base{constructor(e){this._$zValue$_=e}get _$zDoubled$_(){return this._$zValue$_*2}set _$zDoubled$_(e){this._$zValue$_=e/2}_$zMethod$_(){return this._$zValue$_+1}static _$zCreate$_(e){return new Base(e)}}class Child extends Base{_$zField$_=3;static _$zCount$_=0;["_$zComputed$_"](){return this._$zField$_}#e=4;get _$zBoth$_(){return this.#e+this._$zField$_}}const c=new Child(4);c._$zDoubled$_=20,console.log(c._$zValue$_,c._$zDoubled$_,c._$zMethod$_(),c._$zComputed$_(),Child._$zCount$_,Base._$zCreate$_(2)._$zMethod$_(),c._$zBoth$_);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"debug":"S","cache":{"props":{}}}}}: code

```
class Base{constructor(e){this._$zValue$S_=e}get _$zDoubled$S_(){return this._$zValue$S_*2}set _$zDoubled$S_(e){this._$zValue$S_=e/2}_$zMethod$S_(){return this._$zValue$S_+1}static _$zCreate$S_(e){return new Base(e)}}class Child extends Base{_$zField$S_=3;static _$zCount$S_=0;["_$zComputed$S_"](){return this._$zField$S_}#e=4;get _$zBoth$S_(){return this.#e+this._$zField$S_}}const c=new Child(4);c._$zDoubled$S_=20,console.log(c._$zValue$S_,c._$zDoubled$S_,c._$zMethod$S_(),c._$zComputed$S_(),Child._$zCount$S_,Base._$zCreate$S_(2)._$zMethod$S_(),c._$zBoth$S_);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"undeclared":true,"cache":{"props":{}}}}}: code

```
class Base{constructor(e){this.o=e}get u(){return this.o*2}set u(e){this.o=e/2}i(){return this.o+1}static C(e){return new Base(e)}}class Child extends Base{v=3;static B=0;["V"](){return this.v}#e=4;get D(){return this.#e+this.v}}const c=new Child(4);c.u=20,console.log(c.o,c.u,c.i(),c.V(),Child.B,Base.C(2).i(),c.D);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"only_annotated":true,"cache":{"props":{}}}}}: code

```
class Base{constructor(e){this.zValue=e}get zDoubled(){return this.zValue*2}set zDoubled(e){this.zValue=e/2}zMethod(){return this.zValue+1}static zCreate(e){return new Base(e)}}class Child extends Base{zField=3;static zCount=0;["zComputed"](){return this.zField}#e=4;get zBoth(){return this.#e+this.zField}}const c=new Child(4);c.zDoubled=20,console.log(c.zValue,c.zDoubled,c.zMethod(),c.zComputed(),Child.zCount,Base.zCreate(2).zMethod(),c.zBoth);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"keep_quoted":"strict","cache":{"props":{}}}}}: code

```
class Base{constructor(e){this.o=e}get u(){return this.o*2}set u(e){this.o=e/2}i(){return this.o+1}static C(e){return new Base(e)}}class Child extends Base{v=3;static B=0;["zComputed"](){return this.v}#e=4;get V(){return this.#e+this.v}}const c=new Child(4);c.u=20,console.log(c.o,c.u,c.i(),c.D(),Child.B,Base.C(2).i(),c.V);
```

## prints {"mode":"copy"}: code

```
class Base { constructor(v) { this.zValue = v; } get zDoubled() { return this.zValue * 2; } set zDoubled(v) { this.zValue = v / 2; } zMethod() { return this.zValue + 1; } static zCreate(v) { return new Base(v); } } class Child extends Base { zField = 3; static zCount = 0; ["zComputed"]() { return this.zField; } #zSecret = 4; get zBoth() { return this.#zSecret + this.zField; } } const c = new Child(4); c.zDoubled = 20; console.log(c.zValue, c.zDoubled, c.zMethod(), c.zComputed(), Child.zCount, Base.zCreate(2).zMethod(), c.zBoth);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"cache":{}}}}: code

```
class Base{constructor(e){this.o=e}get u(){return this.o*2}set u(e){this.o=e/2}i(){return this.o+1}static C(e){return new Base(e)}}class Child extends Base{v=3;static B=0;["V"](){return this.v}#e=4;get D(){return this.#e+this.v}}const c=new Child(4);c.u=20,console.log(c.o,c.u,c.i(),c.V(),Child.B,Base.C(2).i(),c.D);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"keep_quoted":true,"cache":{}}}}: code

```
class Base{constructor(e){this.o=e}get u(){return this.o*2}set u(e){this.o=e/2}i(){return this.o+1}static C(e){return new Base(e)}}class Child extends Base{v=3;static B=0;["zComputed"](){return this.v}#e=4;get V(){return this.#e+this.v}}const c=new Child(4);c.u=20,console.log(c.o,c.u,c.i(),c.zComputed(),Child.B,Base.C(2).i(),c.V);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"keep_quoted":"strict","cache":{}}}}: code

```
class Base{constructor(e){this.o=e}get u(){return this.o*2}set u(e){this.o=e/2}i(){return this.o+1}static C(e){return new Base(e)}}class Child extends Base{v=3;static B=0;["zComputed"](){return this.v}#e=4;get V(){return this.#e+this.v}}const c=new Child(4);c.u=20,console.log(c.o,c.u,c.i(),c.D(),Child.B,Base.C(2).i(),c.V);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"reserved":["zAlpha","zValue"],"cache":{}}}}: code

```
class Base{constructor(e){this.zValue=e}get o(){return this.zValue*2}set o(e){this.zValue=e/2}u(){return this.zValue+1}static i(e){return new Base(e)}}class Child extends Base{C=3;static v=0;["B"](){return this.C}#e=4;get V(){return this.#e+this.C}}const c=new Child(4);c.o=20,console.log(c.zValue,c.o,c.u(),c.B(),Child.v,Base.i(2).u(),c.V);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"regex":{"regexp":"^_"},"cache":{}}}}: code

```
class Base{constructor(e){this.zValue=e}get zDoubled(){return this.zValue*2}set zDoubled(e){this.zValue=e/2}zMethod(){return this.zValue+1}static zCreate(e){return new Base(e)}}class Child extends Base{zField=3;static zCount=0;["zComputed"](){return this.zField}#e=4;get zBoth(){return this.#e+this.zField}}const c=new Child(4);c.zDoubled=20,console.log(c.zValue,c.zDoubled,c.zMethod(),c.zComputed(),Child.zCount,Base.zCreate(2).zMethod(),c.zBoth);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"regex":"^(zAlpha|zLit|zValue)$","cache":{}}}}: code

```
class Base{constructor(e){this.o=e}get zDoubled(){return this.o*2}set zDoubled(e){this.o=e/2}zMethod(){return this.o+1}static zCreate(e){return new Base(e)}}class Child extends Base{zField=3;static zCount=0;["zComputed"](){return this.zField}#e=4;get zBoth(){return this.#e+this.zField}}const c=new Child(4);c.zDoubled=20,console.log(c.o,c.zDoubled,c.zMethod(),c.zComputed(),Child.zCount,Base.zCreate(2).zMethod(),c.zBoth);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"debug":true,"cache":{}}}}: code

```
class Base{constructor(e){this._$zValue$_=e}get _$zDoubled$_(){return this._$zValue$_*2}set _$zDoubled$_(e){this._$zValue$_=e/2}_$zMethod$_(){return this._$zValue$_+1}static _$zCreate$_(e){return new Base(e)}}class Child extends Base{_$zField$_=3;static _$zCount$_=0;["_$zComputed$_"](){return this._$zField$_}#e=4;get _$zBoth$_(){return this.#e+this._$zField$_}}const c=new Child(4);c._$zDoubled$_=20,console.log(c._$zValue$_,c._$zDoubled$_,c._$zMethod$_(),c._$zComputed$_(),Child._$zCount$_,Base._$zCreate$_(2)._$zMethod$_(),c._$zBoth$_);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"debug":"S","cache":{}}}}: code

```
class Base{constructor(e){this._$zValue$S_=e}get _$zDoubled$S_(){return this._$zValue$S_*2}set _$zDoubled$S_(e){this._$zValue$S_=e/2}_$zMethod$S_(){return this._$zValue$S_+1}static _$zCreate$S_(e){return new Base(e)}}class Child extends Base{_$zField$S_=3;static _$zCount$S_=0;["_$zComputed$S_"](){return this._$zField$S_}#e=4;get _$zBoth$S_(){return this.#e+this._$zField$S_}}const c=new Child(4);c._$zDoubled$S_=20,console.log(c._$zValue$S_,c._$zDoubled$S_,c._$zMethod$S_(),c._$zComputed$S_(),Child._$zCount$S_,Base._$zCreate$S_(2)._$zMethod$S_(),c._$zBoth$S_);
```
