## tokenizes: tokens

```
class[0,5] name[6,13] {[14,15] privateId[18,24|19,24]="value" =[25,26] num[27,28] ;[28,29] name[32,38] privateId[39,49|40,49]="instances" =[50,51] num[52,53] ;[53,54] name[58,64] {[65,66] name[71,78] .[78,79] privateId[79,89|80,89]="instances" ++/--[89,91] ;[91,92] }[95,96] name[100,103] ([103,104] name[104,108] =[109,110] num[111,112] )[112,113] {[114,115] this[120,124] .[124,125] privateId[125,131|126,131]="value" _=[132,134] name[135,139] ;[139,140] return[145,151] this[152,156] .[156,157] privateId[157,163|158,163]="value" ;[163,164] }[167,168] name[172,175] name[176,181] ([181,182] )[182,183] {[184,185] return[190,196] this[197,201] .[201,202] privateId[202,208|203,208]="value" ;[208,209] }[212,213] }[214,215] export[217,223] default[224,231] new[232,235] name[236,243] ([243,244] )[244,245] .[245,246] name[246,249] ([249,250] )[250,251] ;[251,252] end=253
```

## parses: tree

```
Program[0,253] sourceType="module"
  body[0]: ClassDeclaration[0,215]
    id: Identifier[6,13] name="Counter"
    body: ClassBody[14,215]
      body[0]: PropertyDefinition[18,29]
        key: PrivateIdentifier[18,24] name="value"
        value: Literal[27,28] value=0 raw="0"
      body[1]: PropertyDefinition[32,54] static
        key: PrivateIdentifier[39,49] name="instances"
        value: Literal[52,53] value=0 raw="0"
      body[2]: StaticBlock[58,96]
        body: ExpressionStatement[71,92]
          expression: UpdateExpression[71,91] operator="++"
            argument: MemberExpression[71,89]
              object: Identifier[71,78] name="Counter"
              property: PrivateIdentifier[79,89] name="instances"
      body[3]: MethodDefinition[100,168] kind="method"
        key: Identifier[100,103] name="inc"
        value: FunctionExpression[103,168]
          params: AssignmentPattern[104,112]
            left: Identifier[104,108] name="step"
            right: Literal[111,112] value=1 raw="1"
          body: BlockStatement[114,168]
            body[0]: ExpressionStatement[120,140]
              expression: AssignmentExpression[120,139] operator="+="
                left: MemberExpression[120,131]
                  object: ThisExpression[120,124]
                  property: PrivateIdentifier[125,131] name="value"
                right: Identifier[135,139] name="step"
            body[1]: ReturnStatement[145,164]
              argument: MemberExpression[152,163]
                object: ThisExpression[152,156]
                property: PrivateIdentifier[157,163] name="value"
      body[4]: MethodDefinition[172,213] kind="get"
        key: Identifier[176,181] name="value"
        value: FunctionExpression[181,213]
          body: BlockStatement[184,213]
            body: ReturnStatement[190,209]
              argument: MemberExpression[197,208]
                object: ThisExpression[197,201]
                property: PrivateIdentifier[202,208] name="value"
  body[1]: ExportDefaultDeclaration[217,252]
    declaration: CallExpression[232,251]
      callee: MemberExpression[232,249]
        object: NewExpression[232,245]
          callee: Identifier[236,243] name="Counter"
        property: Identifier[246,249] name="inc"
```

## prints {"mode":"beautify"}: code

```
class Counter {
  #value=0;
  static #instances=0;
  static {
    Counter.#instances++;
  }
  inc(step = 1) {
    this.#value += step;
    return this.#value;
  }
  get value() {
    return this.#value;
  }
}

export default (new Counter()).inc();
```

## prints {"mode":"minify"}: code

```
class Counter{#value=0;static#instances=0;static{Counter.#instances++}inc(step=1){this.#value+=step;return this.#value}get value(){return this.#value}}export default(new Counter).inc();
```

## prints {"mode":"copy"}: code

```
class Counter {
  #value = 0;
  static #instances = 0;

  static {
    Counter.#instances++;
  }

  inc(step = 1) {
    this.#value += step;
    return this.#value;
  }

  get value() {
    return this.#value;
  }
}

export default new Counter().inc();

```
