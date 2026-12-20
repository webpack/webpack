## tokenizes: tokens

```
class[0,5] name[6,7] extends[8,15] name[16,17] {[18,19] privateId[20,22|21,22]="x" =[23,24] num[25,26] ;[26,27] name[28,34] name[35,36] ([36,37] )[37,38] {[38,39] return[40,46] privateId[47,49|48,49]="x" in[50,52] this[53,57] }[58,59] name[60,66] {[67,68] name[69,70] }[71,72] name[73,76] [[77,78] name[78,79] ][79,80] ([80,81] )[81,82] {[82,83] }[83,84] string[85,88|86,87]="q" ([88,89] )[89,90] {[90,91] }[91,92] name[93,99] name[100,105] *[106,107] name[107,108] ([108,109] )[109,110] {[110,111] }[111,112] }[113,114] end=114
```

## parses: tree

```
Program[0,114] sourceType="module"
  body: ClassDeclaration[0,114]
    id: Identifier[6,7] name="A"
    superClass: Identifier[16,17] name="B"
    body: ClassBody[18,114]
      body[0]: PropertyDefinition[20,27]
        key: PrivateIdentifier[20,22] name="x"
        value: Literal[25,26] value=1 raw="1"
      body[1]: MethodDefinition[28,59] static kind="method"
        key: Identifier[35,36] name="m"
        value: FunctionExpression[36,59]
          body: BlockStatement[38,59]
            body: ReturnStatement[40,57]
              argument: BinaryExpression[47,57] operator="in"
                left: PrivateIdentifier[47,49] name="x"
                right: ThisExpression[53,57]
      body[2]: StaticBlock[60,72]
        body: ExpressionStatement[69,70]
          expression: Identifier[69,70] name="a"
      body[3]: MethodDefinition[73,84] computed kind="get"
        key: Identifier[78,79] name="k"
        value: FunctionExpression[80,84]
          body: BlockStatement[82,84]
      body[4]: MethodDefinition[85,92] kind="method"
        key: Literal[85,88] value="q" raw="'q'"
        value: FunctionExpression[88,92]
          body: BlockStatement[90,92]
      body[5]: MethodDefinition[93,112] static kind="method"
        key: Identifier[107,108] name="g"
        value: FunctionExpression[108,112] generator async
          body: BlockStatement[110,112]
```

## prints {"mode":"beautify"}: code

```
class A extends B {
  #x=1;
  static m() {
    return #x in this;
  }
  static {
    a;
  }
  get [k]() {}
  q() {}
  static async* g() {}
}
```

## prints {"mode":"minify"}: code

```
class A extends B{#x=1;static m(){return#x in this}static{a}get[k](){}q(){}static async*g(){}}
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
class A extends B{#t=1;static m(){return#t in this}static{a}get[k](){}q(){}static async*g(){}}
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
class A extends B{#t=1;static m(){return#t in this}static{a}get[k](){}q(){}static async*g(){}}
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
class A extends B{#x=1;static m(){return#x in this}static{a}get[k](){}'q'(){}static async*g(){}}
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
class A extends B{#t=1
static m(){return#t in this}static{a}get[k](){}q(){}static async*g(){}}
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
class A extends B{#t=1;static m(){return#t in this}static{a}get[k](){}q(){}static async*g(){}}
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
class A extends B{#t=1;static m(){return#t in this}static{a}get[k](){}q(){}static async*g(){}}
```

## prints {"mode":"copy"}: code

```
class A extends B { #x = 1; static m(){ return #x in this } static { a } get [k](){} 'q'(){} static async *g(){} }
```
