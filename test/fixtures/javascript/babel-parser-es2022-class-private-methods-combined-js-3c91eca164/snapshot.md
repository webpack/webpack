## tokenizes: tokens

```
class[0,5] name[6,9] {[10,11] name[14,15] =[16,17] num[18,19] ;[19,20] *[24,25] privateId[25,27|26,27]="a" ([27,28] )[28,29] {[30,31] name[36,41] name[42,45] ([45,46] )[46,47] ;[47,48] }[51,52] privateId[56,58|57,58]="b" =[59,60] num[61,62] ;[62,63] name[67,70] name[71,72] ([72,73] )[73,74] {[75,76] return[77,83] num[84,88] ;[88,89] }[90,91] name[94,97] privateId[98,100|99,100]="c" ([100,101] name[101,102] )[102,103] {[104,105] return[106,112] name[113,114] ;[114,115] }[116,117] privateId[121,123|122,123]="d" ([123,124] )[124,125] {[126,127] return[132,138] name[139,143] .[143,144] name[144,150] ([150,151] )[151,152] ;[152,153] }[156,157] }[158,159] end=160
```

## parses: tree

```
Program[0,160] sourceType="module"
  body: ClassDeclaration[0,159]
    id: Identifier[6,9] name="Foo"
    body: ClassBody[10,159]
      body[0]: PropertyDefinition[14,20]
        key: Identifier[14,15] name="a"
        value: Literal[18,19] value=1 raw="1"
      body[1]: MethodDefinition[24,52] kind="method"
        key: PrivateIdentifier[25,27] name="a"
        value: FunctionExpression[27,52] generator
          body: BlockStatement[30,52]
            body: ExpressionStatement[36,48]
              expression: YieldExpression[36,47]
                argument: CallExpression[42,47]
                  callee: Identifier[42,45] name="bar"
      body[2]: PropertyDefinition[56,63]
        key: PrivateIdentifier[56,58] name="b"
        value: Literal[61,62] value=2 raw="2"
      body[3]: MethodDefinition[67,91] kind="get"
        key: Identifier[71,72] name="b"
        value: FunctionExpression[72,91]
          body: BlockStatement[75,91]
            body: ReturnStatement[77,89]
              argument: Literal[84,88] value=9999 raw="9999"
      body[4]: MethodDefinition[94,117] kind="set"
        key: PrivateIdentifier[98,100] name="c"
        value: FunctionExpression[100,117]
          params: Identifier[101,102] name="x"
          body: BlockStatement[104,117]
            body: ReturnStatement[106,115]
              argument: Identifier[113,114] name="x"
      body[5]: MethodDefinition[121,157] kind="method"
        key: PrivateIdentifier[121,123] name="d"
        value: FunctionExpression[123,157]
          body: BlockStatement[126,157]
            body: ReturnStatement[132,153]
              argument: CallExpression[139,152]
                callee: MemberExpression[139,150]
                  object: Identifier[139,143] name="Math"
                  property: Identifier[144,150] name="random"
```

## prints {"mode":"beautify"}: code

```
class Foo {
  a=1;
  * #a() {
    yield bar();
  }
  #b=2;
  get b() {
    return 9999;
  }
  set #c(x) {
    return x;
  }
  #d() {
    return Math.random();
  }
}
```

## prints {"mode":"minify"}: code

```
class Foo{a=1;*#a(){yield bar()}#b=2;get b(){return 9999}set#c(x){return x}#d(){return Math.random()}}
```

## prints {"mode":"copy"}: code

```
class Foo {
  a = 1;

  *#a() {
    yield bar();
  }

  #b = 2;

  get b() { return 9999; }
  set #c(x) { return x; }

  #d() {
    return Math.random();
  }
}

```
