## tokenizes: tokens

```
export[0,6] class[7,12] name[13,14] {[14,15] privateId[15,17|16,17]="a" ([17,18] )[18,19] {[19,20] return[20,26] num[27,28] }[28,29] privateId[29,31|30,31]="b" =[31,32] num[32,33] ;[33,34] privateId[34,36|35,36]="c" =[36,37] name[37,38] ([38,39] )[39,40] ;[40,41] name[41,44] privateId[45,47|46,47]="d" ([47,48] )[48,49] {[49,50] return[50,56] num[57,58] }[58,59] name[59,62] privateId[63,65|64,65]="d" ([65,66] name[66,67] )[67,68] {[68,69] }[69,70] name[70,76] privateId[77,79|78,79]="e" ([79,80] )[80,81] {[81,82] }[82,83] privateId[83,85|84,85]="f" ;[85,86] name[86,87] ([87,88] )[88,89] {[89,90] return[90,96] this[97,101] .[101,102] privateId[102,104|103,104]="f" }[104,105] }[105,106] end=106
```

## parses: tree

```
Program[0,106] sourceType="module"
  body: ExportNamedDeclaration[0,106]
    declaration: ClassDeclaration[7,106]
      id: Identifier[13,14] name="C"
      body: ClassBody[14,106]
        body[0]: MethodDefinition[15,29] kind="method"
          key: PrivateIdentifier[15,17] name="a"
          value: FunctionExpression[17,29]
            body: BlockStatement[19,29]
              body: ReturnStatement[20,28]
                argument: Literal[27,28] value=1 raw="1"
        body[1]: PropertyDefinition[29,34]
          key: PrivateIdentifier[29,31] name="b"
          value: Literal[32,33] value=2 raw="2"
        body[2]: PropertyDefinition[34,41]
          key: PrivateIdentifier[34,36] name="c"
          value: CallExpression[37,40]
            callee: Identifier[37,38] name="g"
        body[3]: MethodDefinition[41,59] kind="get"
          key: PrivateIdentifier[45,47] name="d"
          value: FunctionExpression[47,59]
            body: BlockStatement[49,59]
              body: ReturnStatement[50,58]
                argument: Literal[57,58] value=1 raw="1"
        body[4]: MethodDefinition[59,70] kind="set"
          key: PrivateIdentifier[63,65] name="d"
          value: FunctionExpression[65,70]
            params: Identifier[66,67] name="v"
            body: BlockStatement[68,70]
        body[5]: MethodDefinition[70,83] static kind="method"
          key: PrivateIdentifier[77,79] name="e"
          value: FunctionExpression[79,83]
            body: BlockStatement[81,83]
        body[6]: PropertyDefinition[83,86]
          key: PrivateIdentifier[83,85] name="f"
        body[7]: MethodDefinition[86,105] kind="method"
          key: Identifier[86,87] name="m"
          value: FunctionExpression[87,105]
            body: BlockStatement[89,105]
              body: ReturnStatement[90,104]
                argument: MemberExpression[97,104]
                  object: ThisExpression[97,101]
                  property: PrivateIdentifier[102,104] name="f"
```

## prints {"mode":"beautify"}: code

```
export class C {
  #a() {
    return 1;
  }
  #b=2;
  #c=g();
  get #d() {
    return 1;
  }
  set #d(v) {}
  static #e() {}
  #f;
  m() {
    return this.#f;
  }
}
```

## prints {"mode":"minify"}: code

```
export class C{#a(){return 1}#b=2;#c=g();get#d(){return 1}set#d(v){}static#e(){}#f;m(){return this.#f}}
```

## prints {"mode":"minify","compress":{},"mangle":{},"module":true}: code

```
export class C{#r=g();#c;m(){return this.#c}}
```

## prints {"mode":"copy"}: code

```
export class C{#a(){return 1}#b=2;#c=g();get #d(){return 1}set #d(v){}static #e(){}#f;m(){return this.#f}}
```
