## tokenizes: tokens

```
class[0,5] name[6,9] {[10,11] name[14,20] name[21,26] =[27,28] new[29,32] name[33,43] ([43,44] num[44,45] )[45,46] ;[46,47] privateId[50,57|51,57]="xValue" =[58,59] num[60,61] ;[61,62] name[65,68] privateId[69,71|70,71]="x" ([71,72] )[72,73] {[74,75] return[76,82] this[83,87] .[87,88] privateId[88,95|89,95]="xValue" ;[95,96] }[97,98] name[101,104] privateId[105,107|106,107]="x" ([107,108] name[108,113] )[113,114] {[115,116] this[121,125] .[125,126] privateId[126,133|127,133]="xValue" =[134,135] name[136,141] ;[141,142] name[147,153] .[153,154] name[154,175] ([175,176] this[176,180] .[180,181] privateId[181,188|182,188]="render" .[188,189] name[189,193] ([193,194] this[194,198] )[198,199] )[199,200] ;[200,201] }[204,205] privateId[208,216|209,216]="clicked" ([216,217] )[217,218] {[219,220] this[225,229] .[229,230] privateId[230,232|231,232]="x" ++/--[232,234] ;[234,235] }[238,239] privateId[242,249|243,249]="render" ([249,250] )[250,251] {[252,253] this[258,262] .[262,263] name[263,274] =[275,276] this[277,281] .[281,282] privateId[282,284|283,284]="x" .[284,285] name[285,293] ([293,294] )[294,295] ;[295,296] }[299,300] }[301,302] end=303
```

## parses: tree

```
Program[0,303] sourceType="module"
  body: ClassDeclaration[0,302]
    id: Identifier[6,9] name="Foo"
    body: ClassBody[10,302]
      body[0]: PropertyDefinition[14,47] static
        key: Identifier[21,26] name="epoch"
        value: NewExpression[29,46]
          callee: Identifier[33,43] name="CustomDate"
          arguments: Literal[44,45] value=0 raw="0"
      body[1]: PropertyDefinition[50,62]
        key: PrivateIdentifier[50,57] name="xValue"
        value: Literal[60,61] value=0 raw="0"
      body[2]: MethodDefinition[65,98] kind="get"
        key: PrivateIdentifier[69,71] name="x"
        value: FunctionExpression[71,98]
          body: BlockStatement[74,98]
            body: ReturnStatement[76,96]
              argument: MemberExpression[83,95]
                object: ThisExpression[83,87]
                property: PrivateIdentifier[88,95] name="xValue"
      body[3]: MethodDefinition[101,205] kind="set"
        key: PrivateIdentifier[105,107] name="x"
        value: FunctionExpression[107,205]
          params: Identifier[108,113] name="value"
          body: BlockStatement[115,205]
            body[0]: ExpressionStatement[121,142]
              expression: AssignmentExpression[121,141] operator="="
                left: MemberExpression[121,133]
                  object: ThisExpression[121,125]
                  property: PrivateIdentifier[126,133] name="xValue"
                right: Identifier[136,141] name="value"
            body[1]: ExpressionStatement[147,201]
              expression: CallExpression[147,200]
                callee: MemberExpression[147,175]
                  object: Identifier[147,153] name="window"
                  property: Identifier[154,175] name="requestAnimationFrame"
                arguments: CallExpression[176,199]
                  callee: MemberExpression[176,193]
                    object: MemberExpression[176,188]
                      object: ThisExpression[176,180]
                      property: PrivateIdentifier[181,188] name="render"
                    property: Identifier[189,193] name="bind"
                  arguments: ThisExpression[194,198]
      body[4]: MethodDefinition[208,239] kind="method"
        key: PrivateIdentifier[208,216] name="clicked"
        value: FunctionExpression[216,239]
          body: BlockStatement[219,239]
            body: ExpressionStatement[225,235]
              expression: UpdateExpression[225,234] operator="++"
                argument: MemberExpression[225,232]
                  object: ThisExpression[225,229]
                  property: PrivateIdentifier[230,232] name="x"
      body[5]: MethodDefinition[242,300] kind="method"
        key: PrivateIdentifier[242,249] name="render"
        value: FunctionExpression[249,300]
          body: BlockStatement[252,300]
            body: ExpressionStatement[258,296]
              expression: AssignmentExpression[258,295] operator="="
                left: MemberExpression[258,274]
                  object: ThisExpression[258,262]
                  property: Identifier[263,274] name="textContent"
                right: CallExpression[277,295]
                  callee: MemberExpression[277,293]
                    object: MemberExpression[277,284]
                      object: ThisExpression[277,281]
                      property: PrivateIdentifier[282,284] name="x"
                    property: Identifier[285,293] name="toString"
```

## prints {"mode":"beautify"}: code

```
class Foo {
  static epoch=new CustomDate(0);
  #xValue=0;
  get #x() {
    return this.#xValue;
  }
  set #x(value) {
    this.#xValue = value;
    window.requestAnimationFrame(this.#render.bind(this));
  }
  #clicked() {
    this.#x++;
  }
  #render() {
    this.textContent = this.#x.toString();
  }
}
```

## prints {"mode":"minify"}: code

```
class Foo{static epoch=new CustomDate(0);#xValue=0;get#x(){return this.#xValue}set#x(value){this.#xValue=value;window.requestAnimationFrame(this.#render.bind(this))}#clicked(){this.#x++}#render(){this.textContent=this.#x.toString()}}
```

## prints {"mode":"copy"}: code

```
class Foo {
  static epoch = new CustomDate(0);
  #xValue = 0;
  get #x() { return this.#xValue; }
  set #x(value) {
    this.#xValue = value;
    window.requestAnimationFrame(this.#render.bind(this));
  }
  #clicked() {
    this.#x++;
  }
  #render() {
    this.textContent = this.#x.toString();
  }
}

```
