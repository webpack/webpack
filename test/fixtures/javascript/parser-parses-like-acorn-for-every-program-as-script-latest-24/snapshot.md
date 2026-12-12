## tokenizes: tokens

```
class[0,5] name[6,7] extends[8,15] name[16,17] {[18,19] name[20,31] ([31,32] )[32,33] {[34,35] super[36,41] ([41,42] )[42,43] ;[43,44] }[45,46] name[47,53] name[54,55] ([55,56] )[56,57] {[58,59] }[59,60] name[61,64] name[65,66] ([66,67] )[67,68] {[69,70] }[70,71] name[72,75] name[76,77] ([77,78] name[78,79] )[79,80] {[81,82] }[82,83] privateId[84,86|85,86]="p" =[87,88] num[89,90] ;[90,91] name[92,98] privateId[99,101|100,101]="q" ;[101,102] name[103,109] {[110,111] this[112,116] .[116,117] name[117,118] }[119,120] name[121,122] ([122,123] )[123,124] {[125,126] return[127,133] privateId[134,136|135,136]="p" in[137,139] this[140,144] }[145,146] }[147,148] end=148
```

## parses: tree

```
Program[0,148] sourceType="module"
  body: ClassDeclaration[0,148]
    id: Identifier[6,7] name="A"
    superClass: Identifier[16,17] name="B"
    body: ClassBody[18,148]
      body[0]: MethodDefinition[20,46] kind="constructor"
        key: Identifier[20,31] name="constructor"
        value: FunctionExpression[31,46]
          body: BlockStatement[34,46]
            body: ExpressionStatement[36,44]
              expression: CallExpression[36,43]
                callee: Super[36,41]
      body[1]: MethodDefinition[47,60] static kind="method"
        key: Identifier[54,55] name="s"
        value: FunctionExpression[55,60]
          body: BlockStatement[58,60]
      body[2]: MethodDefinition[61,71] kind="get"
        key: Identifier[65,66] name="g"
        value: FunctionExpression[66,71]
          body: BlockStatement[69,71]
      body[3]: MethodDefinition[72,83] kind="set"
        key: Identifier[76,77] name="s"
        value: FunctionExpression[77,83]
          params: Identifier[78,79] name="v"
          body: BlockStatement[81,83]
      body[4]: PropertyDefinition[84,91]
        key: PrivateIdentifier[84,86] name="p"
        value: Literal[89,90] value=1 raw="1"
      body[5]: PropertyDefinition[92,102] static
        key: PrivateIdentifier[99,101] name="q"
      body[6]: StaticBlock[103,120]
        body: ExpressionStatement[112,118]
          expression: MemberExpression[112,118]
            object: ThisExpression[112,116]
            property: Identifier[117,118] name="x"
      body[7]: MethodDefinition[121,146] kind="method"
        key: Identifier[121,122] name="m"
        value: FunctionExpression[122,146]
          body: BlockStatement[125,146]
            body: ReturnStatement[127,144]
              argument: BinaryExpression[134,144] operator="in"
                left: PrivateIdentifier[134,136] name="p"
                right: ThisExpression[140,144]
```

## prints {"mode":"beautify"}: code

```
class A extends B {
  constructor() {
    super();
  }
  static s() {}
  get g() {}
  set s(v) {}
  #p=1;
  static #q;
  static {
    this.x;
  }
  m() {
    return #p in this;
  }
}
```

## prints {"mode":"minify"}: code

```
class A extends B{constructor(){super()}static s(){}get g(){}set s(v){}#p=1;static#q;static{this.x}m(){return#p in this}}
```

## prints {"mode":"copy"}: code

```
class A extends B { constructor() { super(); } static s() {} get g() {} set s(v) {} #p = 1; static #q; static { this.x } m() { return #p in this } }
```
