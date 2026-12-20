## tokenizes: tokens

```
class[0,5] name[6,7] extends[8,15] name[16,17] {[18,19] [[20,21] function[21,29] ([30,31] )[31,32] {[33,34] }[34,35] ][35,36] ([36,37] )[37,38] {[39,40] }[40,41] name[42,48] [[49,50] function[50,58] ([59,60] )[60,61] {[62,63] }[63,64] ][64,65] ([65,66] )[66,67] {[68,69] }[69,70] privateId[71,73|72,73]="m" ([73,74] )[74,75] {[76,77] }[77,78] name[79,85] privateId[86,88|87,88]="x" =[89,90] num[91,92] ;[92,93] name[94,97] privateId[98,100|99,100]="y" ([100,101] )[101,102] {[103,104] }[104,105] name[106,109] privateId[110,112|111,112]="y" ([112,113] name[113,114] )[114,115] {[116,117] }[117,118] name[119,125] name[126,131] *[132,133] [[133,134] name[134,135] ][135,136] ([136,137] )[137,138] {[139,140] }[140,141] name[142,143] =[144,145] num[146,147] ;[147,148] name[149,155] name[156,157] ;[157,158] [[159,160] name[160,161] ][161,162] =[163,164] num[165,166] ;[166,167] string[168,171|169,170]="x" =[172,173] num[174,175] ;[175,176] privateId[177,179|178,179]="p" =[180,181] num[182,183] ;[183,184] name[185,191] {[192,193] name[194,195] }[196,197] name[198,204] ([204,205] )[205,206] {[207,208] }[208,209] name[210,213] ([213,214] )[214,215] {[216,217] }[217,218] name[219,222] ([222,223] )[223,224] {[225,226] }[226,227] name[228,233] ([233,234] )[234,235] {[236,237] }[237,238] name[239,240] ([240,241] )[241,242] {[243,244] super[245,250] .[250,251] name[251,252] ([252,253] )[253,254] ;[254,255] this[256,260] .[260,261] privateId[261,263|262,263]="x" ;[263,264] this[265,269] ?.[269,271] privateId[271,273|272,273]="x" ;[273,274] privateId[275,277|276,277]="x" in[278,280] this[281,285] }[286,287] name[288,299] ([299,300] )[300,301] {[302,303] super[304,309] ([309,310] )[310,311] }[312,313] }[314,315] end=315
```

## parses: tree

```
Program[0,315] sourceType="module"
  body: ClassDeclaration[0,315]
    id: Identifier[6,7] name="A"
    superClass: Identifier[16,17] name="B"
    body: ClassBody[18,315]
      body[0]: MethodDefinition[20,41] computed kind="method"
        key: FunctionExpression[21,35]
          body: BlockStatement[33,35]
        value: FunctionExpression[36,41]
          body: BlockStatement[39,41]
      body[1]: MethodDefinition[42,70] computed static kind="method"
        key: FunctionExpression[50,64]
          body: BlockStatement[62,64]
        value: FunctionExpression[65,70]
          body: BlockStatement[68,70]
      body[2]: MethodDefinition[71,78] kind="method"
        key: PrivateIdentifier[71,73] name="m"
        value: FunctionExpression[73,78]
          body: BlockStatement[76,78]
      body[3]: PropertyDefinition[79,93] static
        key: PrivateIdentifier[86,88] name="x"
        value: Literal[91,92] value=1 raw="1"
      body[4]: MethodDefinition[94,105] kind="get"
        key: PrivateIdentifier[98,100] name="y"
        value: FunctionExpression[100,105]
          body: BlockStatement[103,105]
      body[5]: MethodDefinition[106,118] kind="set"
        key: PrivateIdentifier[110,112] name="y"
        value: FunctionExpression[112,118]
          params: Identifier[113,114] name="v"
          body: BlockStatement[116,118]
      body[6]: MethodDefinition[119,141] computed static kind="method"
        key: Identifier[134,135] name="k"
        value: FunctionExpression[136,141] generator async
          body: BlockStatement[139,141]
      body[7]: PropertyDefinition[142,148]
        key: Identifier[142,143] name="a"
        value: Literal[146,147] value=1 raw="1"
      body[8]: PropertyDefinition[149,158] static
        key: Identifier[156,157] name="b"
      body[9]: PropertyDefinition[159,167] computed
        key: Identifier[160,161] name="k"
        value: Literal[165,166] value=1 raw="1"
      body[10]: PropertyDefinition[168,176]
        key: Literal[168,171] value="x" raw="'x'"
        value: Literal[174,175] value=1 raw="1"
      body[11]: PropertyDefinition[177,184]
        key: PrivateIdentifier[177,179] name="p"
        value: Literal[182,183] value=1 raw="1"
      body[12]: StaticBlock[185,197]
        body: ExpressionStatement[194,195]
          expression: Identifier[194,195] name="a"
      body[13]: MethodDefinition[198,209] kind="method"
        key: Identifier[198,204] name="static"
        value: FunctionExpression[204,209]
          body: BlockStatement[207,209]
      body[14]: MethodDefinition[210,218] kind="method"
        key: Identifier[210,213] name="get"
        value: FunctionExpression[213,218]
          body: BlockStatement[216,218]
      body[15]: MethodDefinition[219,227] kind="method"
        key: Identifier[219,222] name="set"
        value: FunctionExpression[222,227]
          body: BlockStatement[225,227]
      body[16]: MethodDefinition[228,238] kind="method"
        key: Identifier[228,233] name="async"
        value: FunctionExpression[233,238]
          body: BlockStatement[236,238]
      body[17]: MethodDefinition[239,287] kind="method"
        key: Identifier[239,240] name="m"
        value: FunctionExpression[240,287]
          body: BlockStatement[243,287]
            body[0]: ExpressionStatement[245,255]
              expression: CallExpression[245,254]
                callee: MemberExpression[245,252]
                  object: Super[245,250]
                  property: Identifier[251,252] name="x"
            body[1]: ExpressionStatement[256,264]
              expression: MemberExpression[256,263]
                object: ThisExpression[256,260]
                property: PrivateIdentifier[261,263] name="x"
            body[2]: ExpressionStatement[265,274]
              expression: ChainExpression[265,273]
                expression: MemberExpression[265,273] optional
                  object: ThisExpression[265,269]
                  property: PrivateIdentifier[271,273] name="x"
            body[3]: ExpressionStatement[275,285]
              expression: BinaryExpression[275,285] operator="in"
                left: PrivateIdentifier[275,277] name="x"
                right: ThisExpression[281,285]
      body[18]: MethodDefinition[288,313] kind="constructor"
        key: Identifier[288,299] name="constructor"
        value: FunctionExpression[299,313]
          body: BlockStatement[302,313]
            body: ExpressionStatement[304,311]
              expression: CallExpression[304,311]
                callee: Super[304,309]
```

## prints {"mode":"beautify"}: code

```
class A extends B {
  [function () {}]() {}
  static [function () {}]() {}
  #m() {}
  static #x=1;
  get #y() {}
  set #y(v) {}
  static async* [k]() {}
  a=1;
  static b;
  [k]=1;
  x=1;
  #p=1;
  static {
    a;
  }
  static() {}
  get() {}
  set() {}
  async() {}
  m() {
    super.x();
    this.#x;
    this?.#x;
    #x in this;
  }
  constructor() {
    super();
  }
}
```

## prints {"mode":"minify"}: code

```
class A extends B{[function(){}](){}static[function(){}](){}#m(){}static#x=1;get#y(){}set#y(v){}static async*[k](){}a=1;static b;[k]=1;x=1;#p=1;static{a}static(){}get(){}set(){}async(){}m(){super.x();this.#x;this?.#x;#x in this}constructor(){super()}}
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
class A extends B{[function(){}](){}static[function(){}](){}#t(){}static#s=1;get#c(){}set#c(t){}static async*[k](){}a=1;static b;[k]=1;x=1;#i=1;static{a}static(){}get(){}set(){}async(){}m(){super.x(),this.#s,#s in this}constructor(){super()}}
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
class A extends B{[function(){}](){}static[function(){}](){}#t(){}static#s=1;get#c(){}set#c(t){}static async*[k](){}a=1;static b;[k]=1;x=1;#i=1;static{a}static(){}get(){}set(){}async(){}m(){super.x(),this.#s,#s in this}constructor(){super()}}
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
class A extends B{[function(){}](){}static[function(){}](){}#m(){}static#x=1;get#y(){}set#y(v){}static async*[k](){}a=1;static b;[k]=1;'x'=1;#p=1;static{a}static(){}get(){}set(){}async(){}m(){super.x(),this.#x,#x in this}constructor(){super()}}
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
class A extends B{[function(){}](){}static[function(){}](){}#t(){}static#s=1
get#c(){}set#c(t){}static async*[k](){}a=1
static b;[k]=1
x=1
#i=1
static{a}"static"(){}get(){}set(){}async(){}m(){super.x(),this.#s,#s in this}constructor(){super()}}
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
class A extends B{[function(){}](){}static[function(){}](){}#t(){}static#s=1;get#c(){}set#c(t){}static async*[k](){}a=1;static b;[k]=1;x=1;#i=1;static{a}static(){}get(){}set(){}async(){}m(){super.x(),this.#s,#s in this}constructor(){super()}}
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
class A extends B{[function(){}](){}static[function(){}](){}#t(){}static#s=1;get#c(){}set#c(t){}static async*[k](){}a=1;static b;[k]=1;x=1;#i=1;static{a}static(){}get(){}set(){}async(){}m(){super.x(),this.#s,#s in this}constructor(){super()}}
```

## prints {"mode":"copy"}: code

```
class A extends B { [function () {}]() {} static [function () {}]() {} #m() {} static #x = 1; get #y() {} set #y(v) {} static async *[k]() {} a = 1; static b; [k] = 1; 'x' = 1; #p = 1; static { a } static() {} get() {} set() {} async() {} m() { super.x(); this.#x; this?.#x; #x in this } constructor() { super() } }
```
