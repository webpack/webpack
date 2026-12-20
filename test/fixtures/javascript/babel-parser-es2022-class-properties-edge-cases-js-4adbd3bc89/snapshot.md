## tokenizes: tokens

```
class[0,5] name[6,8] {[9,10] name[13,19] name[22,23] name[26,32] }[33,34] class[36,41] name[42,44] {[45,46] name[47,48] }[49,50] class[51,56] name[57,59] {[60,61] name[62,65] }[66,67] class[68,73] name[74,76] {[77,78] name[79,82] }[83,84] class[85,90] name[91,93] {[94,95] name[96,102] }[103,104] class[105,110] name[111,113] {[114,115] name[116,121] }[122,123] class[125,130] name[131,133] {[134,135] name[138,141] *[144,145] name[145,146] ([146,147] )[147,148] {[148,149] }[149,150] }[151,152] class[154,159] name[160,162] {[163,164] name[167,173] *[176,177] name[177,178] ([178,179] )[179,180] {[180,181] }[181,182] }[183,184] class[186,191] name[192,194] {[195,196] name[199,204] name[207,208] ([208,209] )[209,210] {[210,211] }[211,212] }[213,214] class[216,221] name[222,225] {[226,227] name[230,236] name[239,244] name[247,248] }[249,250] class[252,257] name[258,261] {[262,263] name[264,270] ;[270,271] }[272,273] class[275,280] name[281,284] {[285,286] name[289,295] =[296,297] num[298,299] ;[299,300] }[301,302] class[304,309] name[310,313] {[314,315] name[318,321] [[324,325] string[325,328|326,327]="a" ][328,329] ([329,330] )[330,331] {[331,332] }[332,333] }[334,335] class[337,342] name[343,346] {[347,348] name[351,357] name[360,363] name[366,372] ([375,376] )[376,377] {[377,378] }[378,379] }[380,381] end=381
```

## parses: tree

```
Program[0,381] sourceType="module"
  body[0]: ClassDeclaration[0,34]
    id: Identifier[6,8] name="A1"
    body: ClassBody[9,34]
      body[0]: PropertyDefinition[13,23] static
        key: Identifier[22,23] name="a"
      body[1]: PropertyDefinition[26,32]
        key: Identifier[26,32] name="static"
  body[1]: ClassDeclaration[36,50]
    id: Identifier[42,44] name="A2"
    body: ClassBody[45,50]
      body: PropertyDefinition[47,48]
        key: Identifier[47,48] name="a"
  body[2]: ClassDeclaration[51,67]
    id: Identifier[57,59] name="A3"
    body: ClassBody[60,67]
      body: PropertyDefinition[62,65]
        key: Identifier[62,65] name="get"
  body[3]: ClassDeclaration[68,84]
    id: Identifier[74,76] name="A4"
    body: ClassBody[77,84]
      body: PropertyDefinition[79,82]
        key: Identifier[79,82] name="set"
  body[4]: ClassDeclaration[85,104]
    id: Identifier[91,93] name="A5"
    body: ClassBody[94,104]
      body: PropertyDefinition[96,102]
        key: Identifier[96,102] name="static"
  body[5]: ClassDeclaration[105,123]
    id: Identifier[111,113] name="A6"
    body: ClassBody[114,123]
      body: PropertyDefinition[116,121]
        key: Identifier[116,121] name="async"
  body[6]: ClassDeclaration[125,152]
    id: Identifier[131,133] name="A7"
    body: ClassBody[134,152]
      body[0]: PropertyDefinition[138,141]
        key: Identifier[138,141] name="get"
      body[1]: MethodDefinition[144,150] kind="method"
        key: Identifier[145,146] name="a"
        value: FunctionExpression[146,150] generator
          body: BlockStatement[148,150]
  body[7]: ClassDeclaration[154,184]
    id: Identifier[160,162] name="A8"
    body: ClassBody[163,184]
      body: MethodDefinition[167,182] static kind="method"
        key: Identifier[177,178] name="a"
        value: FunctionExpression[178,182] generator
          body: BlockStatement[180,182]
  body[8]: ClassDeclaration[186,214]
    id: Identifier[192,194] name="A9"
    body: ClassBody[195,214]
      body[0]: PropertyDefinition[199,204]
        key: Identifier[199,204] name="async"
      body[1]: MethodDefinition[207,212] kind="method"
        key: Identifier[207,208] name="a"
        value: FunctionExpression[208,212]
          body: BlockStatement[210,212]
  body[9]: ClassDeclaration[216,250]
    id: Identifier[222,225] name="A10"
    body: ClassBody[226,250]
      body[0]: PropertyDefinition[230,244] static
        key: Identifier[239,244] name="async"
      body[1]: PropertyDefinition[247,248]
        key: Identifier[247,248] name="a"
  body[10]: ClassDeclaration[252,273]
    id: Identifier[258,261] name="A11"
    body: ClassBody[262,273]
      body: PropertyDefinition[264,271]
        key: Identifier[264,270] name="static"
  body[11]: ClassDeclaration[275,302]
    id: Identifier[281,284] name="A12"
    body: ClassBody[285,302]
      body: PropertyDefinition[289,300]
        key: Identifier[289,295] name="static"
        value: Literal[298,299] value=0 raw="0"
  body[12]: ClassDeclaration[304,335]
    id: Identifier[310,313] name="A13"
    body: ClassBody[314,335]
      body: MethodDefinition[318,333] computed kind="get"
        key: Literal[325,328] value="a" raw="'a'"
        value: FunctionExpression[329,333]
          body: BlockStatement[331,333]
  body[13]: ClassDeclaration[337,381]
    id: Identifier[343,346] name="A14"
    body: ClassBody[347,381]
      body: MethodDefinition[351,379] static kind="get"
        key: Identifier[366,372] name="static"
        value: FunctionExpression[375,379]
          body: BlockStatement[377,379]
```

## prints {"mode":"beautify"}: code

```
class A1 {
  static a;
  static;
}

class A2 {
  a;
}
class A3 {
  get;
}
class A4 {
  set;
}
class A5 {
  static;
}
class A6 {
  async;
}

class A7 {
  get;
  * a() {}
}

class A8 {
  static * a() {}
}

class A9 {
  async;
  a() {}
}

class A10 {
  static async;
  a;
}

class A11 {
  static;
}

class A12 {
  static=0;
}

class A13 {
  get ["a"]() {}
}

class A14 {
  static get static() {}
}
```

## prints {"mode":"minify"}: code

```
class A1{static a;static}class A2{a}class A3{get}class A4{set}class A5{static}class A6{async}class A7{get;*a(){}}class A8{static*a(){}}class A9{async;a(){}}class A10{static async;a}class A11{static}class A12{static=0}class A13{get["a"](){}}class A14{static get static(){}}
```

## prints {"mode":"copy"}: code

```
class A1 {
  static
  a
  static
}

class A2 { a }
class A3 { get }
class A4 { set }
class A5 { static }
class A6 { async }

class A7 {
  get
  *a(){}
}

class A8 {
  static
  *a(){}
}

class A9 {
  async
  a(){}
}

class A10 {
  static
  async
  a
}

class A11 { static; }

class A12 {
  static = 0;
}

class A13 {
  get
  ['a'](){}
}

class A14 {
  static
  get
  static
  (){}
}
```
