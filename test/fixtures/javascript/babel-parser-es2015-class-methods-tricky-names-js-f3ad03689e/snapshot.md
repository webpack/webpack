## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,15] ([18,19] )[19,20] {[21,22] }[22,23] name[27,30] ([33,34] )[34,35] {[36,37] }[37,38] name[42,48] ([51,52] )[52,53] {[54,55] }[55,56] name[60,65] ([68,69] )[69,70] {[71,72] }[72,73] string[78,83|79,82]="get" ([86,87] )[87,88] {[89,90] }[90,91] string[95,100|96,99]="set" ([103,104] )[104,105] {[106,107] }[107,108] string[112,119|113,118]="async" ([122,123] )[123,124] {[125,126] }[126,127] name[132,138] name[141,144] ([147,148] )[148,149] {[150,151] }[151,152] name[156,162] name[165,168] ([171,172] )[172,173] {[174,175] }[175,176] name[180,186] name[189,195] ([198,199] )[199,200] {[201,202] }[202,203] name[207,213] name[216,221] ([224,225] )[225,226] {[227,228] }[228,229] name[233,239] name[242,243] ([246,247] )[247,248] {[249,250] }[250,251] name[256,259] name[262,267] ([270,271] )[271,272] {[273,274] }[274,275] name[280,286] name[289,292] name[295,301] ([304,305] )[305,306] {[307,308] }[308,309] }[310,311] end=312
```

## parses: tree

```
Program[0,312] sourceType="module"
  body: ClassDeclaration[0,311]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,311]
      body[0]: MethodDefinition[12,23] kind="method"
        key: Identifier[12,15] name="get"
        value: FunctionExpression[18,23]
          body: BlockStatement[21,23]
      body[1]: MethodDefinition[27,38] kind="method"
        key: Identifier[27,30] name="set"
        value: FunctionExpression[33,38]
          body: BlockStatement[36,38]
      body[2]: MethodDefinition[42,56] kind="method"
        key: Identifier[42,48] name="static"
        value: FunctionExpression[51,56]
          body: BlockStatement[54,56]
      body[3]: MethodDefinition[60,73] kind="method"
        key: Identifier[60,65] name="async"
        value: FunctionExpression[68,73]
          body: BlockStatement[71,73]
      body[4]: MethodDefinition[78,91] kind="method"
        key: Literal[78,83] value="get" raw="'get'"
        value: FunctionExpression[86,91]
          body: BlockStatement[89,91]
      body[5]: MethodDefinition[95,108] kind="method"
        key: Literal[95,100] value="set" raw="'set'"
        value: FunctionExpression[103,108]
          body: BlockStatement[106,108]
      body[6]: MethodDefinition[112,127] kind="method"
        key: Literal[112,119] value="async" raw="'async'"
        value: FunctionExpression[122,127]
          body: BlockStatement[125,127]
      body[7]: MethodDefinition[132,152] static kind="method"
        key: Identifier[141,144] name="get"
        value: FunctionExpression[147,152]
          body: BlockStatement[150,152]
      body[8]: MethodDefinition[156,176] static kind="method"
        key: Identifier[165,168] name="set"
        value: FunctionExpression[171,176]
          body: BlockStatement[174,176]
      body[9]: MethodDefinition[180,203] static kind="method"
        key: Identifier[189,195] name="static"
        value: FunctionExpression[198,203]
          body: BlockStatement[201,203]
      body[10]: MethodDefinition[207,229] static kind="method"
        key: Identifier[216,221] name="async"
        value: FunctionExpression[224,229]
          body: BlockStatement[227,229]
      body[11]: MethodDefinition[233,251] static kind="method"
        key: Identifier[242,243] name="a"
        value: FunctionExpression[246,251]
          body: BlockStatement[249,251]
      body[12]: MethodDefinition[256,275] kind="get"
        key: Identifier[262,267] name="async"
        value: FunctionExpression[270,275]
          body: BlockStatement[273,275]
      body[13]: MethodDefinition[280,309] static kind="get"
        key: Identifier[295,301] name="static"
        value: FunctionExpression[304,309]
          body: BlockStatement[307,309]
```

## prints {"mode":"beautify"}: code

```
class A {
  get() {}
  set() {}
  static() {}
  async() {}
  get() {}
  set() {}
  async() {}
  static get() {}
  static set() {}
  static static() {}
  static async() {}
  static a() {}
  get async() {}
  static get static() {}
}
```

## prints {"mode":"minify"}: code

```
class A{get(){}set(){}static(){}async(){}get(){}set(){}async(){}static get(){}static set(){}static static(){}static async(){}static a(){}get async(){}static get static(){}}
```

## prints {"mode":"copy"}: code

```
class A {
  get
  () {}

  set
  () {}

  static
  () {}

  async
  () {}


  'get'
  () {}

  'set'
  () {}

  'async'
  () {}


  static
  get
  () {}

  static
  set
  () {}

  static
  static
  () {}

  static
  async
  () {}

  static
  a
  () {}


  get
  async
  () {}


  static
  get
  static
  () {}
}

```
