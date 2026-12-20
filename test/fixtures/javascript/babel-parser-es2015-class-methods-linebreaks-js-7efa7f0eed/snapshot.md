## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,15] name[18,19] ([22,23] )[23,24] {[25,26] }[26,27] name[31,34] name[37,38] ([41,42] name[42,43] )[43,44] {[45,46] }[46,47] name[51,62] ([65,66] )[66,67] {[68,69] }[69,70] name[74,75] ([78,79] )[79,80] {[81,82] }[82,83] *[87,88] name[91,92] ([95,96] )[96,97] {[98,99] }[99,100] name[104,110] name[113,116] name[119,120] ([123,124] )[124,125] {[126,127] }[127,128] name[132,138] name[141,144] name[147,148] ([151,152] name[152,153] )[153,154] {[155,156] }[156,157] name[161,167] name[170,181] ([184,185] )[185,186] {[187,188] }[188,189] name[193,199] name[202,203] ([206,207] )[207,208] {[209,210] }[210,211] name[215,221] *[224,225] name[228,229] ([232,233] )[233,234] {[235,236] }[236,237] }[238,239] end=239
```

## parses: tree

```
Program[0,239] sourceType="module"
  body: ClassDeclaration[0,239]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,239]
      body[0]: MethodDefinition[12,27] kind="get"
        key: Identifier[18,19] name="a"
        value: FunctionExpression[22,27]
          body: BlockStatement[25,27]
      body[1]: MethodDefinition[31,47] kind="set"
        key: Identifier[37,38] name="a"
        value: FunctionExpression[41,47]
          params: Identifier[42,43] name="a"
          body: BlockStatement[45,47]
      body[2]: MethodDefinition[51,70] kind="constructor"
        key: Identifier[51,62] name="constructor"
        value: FunctionExpression[65,70]
          body: BlockStatement[68,70]
      body[3]: MethodDefinition[74,83] kind="method"
        key: Identifier[74,75] name="a"
        value: FunctionExpression[78,83]
          body: BlockStatement[81,83]
      body[4]: MethodDefinition[87,100] kind="method"
        key: Identifier[91,92] name="a"
        value: FunctionExpression[95,100] generator
          body: BlockStatement[98,100]
      body[5]: MethodDefinition[104,128] static kind="get"
        key: Identifier[119,120] name="a"
        value: FunctionExpression[123,128]
          body: BlockStatement[126,128]
      body[6]: MethodDefinition[132,157] static kind="set"
        key: Identifier[147,148] name="a"
        value: FunctionExpression[151,157]
          params: Identifier[152,153] name="a"
          body: BlockStatement[155,157]
      body[7]: MethodDefinition[161,189] static kind="method"
        key: Identifier[170,181] name="constructor"
        value: FunctionExpression[184,189]
          body: BlockStatement[187,189]
      body[8]: MethodDefinition[193,211] static kind="method"
        key: Identifier[202,203] name="a"
        value: FunctionExpression[206,211]
          body: BlockStatement[209,211]
      body[9]: MethodDefinition[215,237] static kind="method"
        key: Identifier[228,229] name="a"
        value: FunctionExpression[232,237] generator
          body: BlockStatement[235,237]
```

## prints {"mode":"beautify"}: code

```
class A {
  get a() {}
  set a(a) {}
  constructor() {}
  a() {}
  * a() {}
  static get a() {}
  static set a(a) {}
  static constructor() {}
  static a() {}
  static * a() {}
}
```

## prints {"mode":"minify"}: code

```
class A{get a(){}set a(a){}constructor(){}a(){}*a(){}static get a(){}static set a(a){}static constructor(){}static a(){}static*a(){}}
```

## prints {"mode":"copy"}: code

```
class A {
  get
  a
  () {}

  set
  a
  (a) {}

  constructor
  () {}

  a
  () {}

  *
  a
  () {}

  static
  get
  a
  () {}

  static
  set
  a
  (a) {}

  static
  constructor
  () {}

  static
  a
  () {}

  static
  *
  a
  () {}
}
```
