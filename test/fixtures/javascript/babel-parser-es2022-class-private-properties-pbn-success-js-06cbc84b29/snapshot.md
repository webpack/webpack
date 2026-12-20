## tokenizes: tokens

```
class[0,5] name[6,11] {[12,13] privateId[16,18|17,18]="x" =[19,20] num[21,22] ;[22,23] privateId[26,28|27,28]="y" =[29,30] num[31,32] ;[32,33] name[37,48] ([48,49] name[49,50] =[51,52] num[53,54] ,[54,55] name[56,57] =[58,59] num[60,61] )[61,62] {[63,64] this[69,73] .[73,74] privateId[74,76|75,76]="x" =[77,78] +/-[79,80] name[80,81] ;[81,82] this[87,91] .[91,92] privateId[92,94|93,94]="y" =[95,96] +/-[97,98] name[98,99] ;[99,100] }[103,104] name[108,111] name[112,113] ([113,114] )[114,115] {[116,117] return[118,124] this[125,129] .[129,130] privateId[130,132|131,132]="x" }[133,134] name[137,140] name[141,142] ([142,143] name[143,148] )[148,149] {[150,151] this[152,156] .[156,157] privateId[157,159|158,159]="x" =[160,161] +/-[162,163] name[163,168] }[169,170] name[174,177] name[178,179] ([179,180] )[180,181] {[182,183] return[184,190] this[191,195] .[195,196] privateId[196,198|197,198]="y" }[199,200] name[203,206] name[207,208] ([208,209] name[209,214] )[214,215] {[216,217] this[218,222] .[222,223] privateId[223,225|224,225]="y" =[226,227] +/-[228,229] name[229,234] }[235,236] name[240,246] ([246,247] name[247,248] )[248,249] {[250,251] return[252,258] this[259,263] .[263,264] privateId[264,266|265,266]="x" ==/!=/===/!==[267,270] name[271,272] .[272,273] privateId[273,275|274,275]="x" &&[276,278] this[279,283] .[283,284] privateId[284,286|285,286]="y" ==/!=/===/!==[287,290] name[291,292] .[292,293] privateId[293,295|294,295]="y" }[296,297] name[301,309] ([309,310] )[310,311] {[312,313] return[314,320] `[321,322] template[322,328] ${[328,330] this[331,335] .[335,336] privateId[336,338|337,338]="x" }[339,340] template[340,341] ${[341,343] this[344,348] .[348,349] privateId[349,351|350,351]="y" }[352,353] template[353,354] `[354,355] }[356,357] }[358,359] end=360
```

## parses: tree

```
Program[0,360] sourceType="module"
  body: ClassDeclaration[0,359]
    id: Identifier[6,11] name="Point"
    body: ClassBody[12,359]
      body[0]: PropertyDefinition[16,23]
        key: PrivateIdentifier[16,18] name="x"
        value: Literal[21,22] value=1 raw="1"
      body[1]: PropertyDefinition[26,33]
        key: PrivateIdentifier[26,28] name="y"
        value: Literal[31,32] value=2 raw="2"
      body[2]: MethodDefinition[37,104] kind="constructor"
        key: Identifier[37,48] name="constructor"
        value: FunctionExpression[48,104]
          params[0]: AssignmentPattern[49,54]
            left: Identifier[49,50] name="x"
            right: Literal[53,54] value=0 raw="0"
          params[1]: AssignmentPattern[56,61]
            left: Identifier[56,57] name="y"
            right: Literal[60,61] value=0 raw="0"
          body: BlockStatement[63,104]
            body[0]: ExpressionStatement[69,82]
              expression: AssignmentExpression[69,81] operator="="
                left: MemberExpression[69,76]
                  object: ThisExpression[69,73]
                  property: PrivateIdentifier[74,76] name="x"
                right: UnaryExpression[79,81] prefix operator="+"
                  argument: Identifier[80,81] name="x"
            body[1]: ExpressionStatement[87,100]
              expression: AssignmentExpression[87,99] operator="="
                left: MemberExpression[87,94]
                  object: ThisExpression[87,91]
                  property: PrivateIdentifier[92,94] name="y"
                right: UnaryExpression[97,99] prefix operator="+"
                  argument: Identifier[98,99] name="y"
      body[3]: MethodDefinition[108,134] kind="get"
        key: Identifier[112,113] name="x"
        value: FunctionExpression[113,134]
          body: BlockStatement[116,134]
            body: ReturnStatement[118,132]
              argument: MemberExpression[125,132]
                object: ThisExpression[125,129]
                property: PrivateIdentifier[130,132] name="x"
      body[4]: MethodDefinition[137,170] kind="set"
        key: Identifier[141,142] name="x"
        value: FunctionExpression[142,170]
          params: Identifier[143,148] name="value"
          body: BlockStatement[150,170]
            body: ExpressionStatement[152,168]
              expression: AssignmentExpression[152,168] operator="="
                left: MemberExpression[152,159]
                  object: ThisExpression[152,156]
                  property: PrivateIdentifier[157,159] name="x"
                right: UnaryExpression[162,168] prefix operator="+"
                  argument: Identifier[163,168] name="value"
      body[5]: MethodDefinition[174,200] kind="get"
        key: Identifier[178,179] name="y"
        value: FunctionExpression[179,200]
          body: BlockStatement[182,200]
            body: ReturnStatement[184,198]
              argument: MemberExpression[191,198]
                object: ThisExpression[191,195]
                property: PrivateIdentifier[196,198] name="y"
      body[6]: MethodDefinition[203,236] kind="set"
        key: Identifier[207,208] name="y"
        value: FunctionExpression[208,236]
          params: Identifier[209,214] name="value"
          body: BlockStatement[216,236]
            body: ExpressionStatement[218,234]
              expression: AssignmentExpression[218,234] operator="="
                left: MemberExpression[218,225]
                  object: ThisExpression[218,222]
                  property: PrivateIdentifier[223,225] name="y"
                right: UnaryExpression[228,234] prefix operator="+"
                  argument: Identifier[229,234] name="value"
      body[7]: MethodDefinition[240,297] kind="method"
        key: Identifier[240,246] name="equals"
        value: FunctionExpression[246,297]
          params: Identifier[247,248] name="p"
          body: BlockStatement[250,297]
            body: ReturnStatement[252,295]
              argument: LogicalExpression[259,295] operator="&&"
                left: BinaryExpression[259,275] operator="==="
                  left: MemberExpression[259,266]
                    object: ThisExpression[259,263]
                    property: PrivateIdentifier[264,266] name="x"
                  right: MemberExpression[271,275]
                    object: Identifier[271,272] name="p"
                    property: PrivateIdentifier[273,275] name="x"
                right: BinaryExpression[279,295] operator="==="
                  left: MemberExpression[279,286]
                    object: ThisExpression[279,283]
                    property: PrivateIdentifier[284,286] name="y"
                  right: MemberExpression[291,295]
                    object: Identifier[291,292] name="p"
                    property: PrivateIdentifier[293,295] name="y"
      body[8]: MethodDefinition[301,357] kind="method"
        key: Identifier[301,309] name="toString"
        value: FunctionExpression[309,357]
          body: BlockStatement[312,357]
            body: ReturnStatement[314,355]
              argument: TemplateLiteral[321,355]
                quasis[0]: TemplateElement[322,328] value={"raw":"Point<","cooked":"Point<"}
                quasis[1]: TemplateElement[340,341] value={"raw":",","cooked":","}
                quasis[2]: TemplateElement[353,354] value={"raw":">","cooked":">"} tail
                expressions[0]: MemberExpression[331,338]
                  object: ThisExpression[331,335]
                  property: PrivateIdentifier[336,338] name="x"
                expressions[1]: MemberExpression[344,351]
                  object: ThisExpression[344,348]
                  property: PrivateIdentifier[349,351] name="y"
```

## prints {"mode":"beautify"}: code

```
class Point {
  #x=1;
  #y=2;
  constructor(x = 0, y = 0) {
    this.#x = +x;
    this.#y = +y;
  }
  get x() {
    return this.#x;
  }
  set x(value) {
    this.#x = +value;
  }
  get y() {
    return this.#y;
  }
  set y(value) {
    this.#y = +value;
  }
  equals(p) {
    return this.#x === p.#x && this.#y === p.#y;
  }
  toString() {
    return `Point<${this.#x},${this.#y}>`;
  }
}
```

## prints {"mode":"minify"}: code

```
class Point{#x=1;#y=2;constructor(x=0,y=0){this.#x=+x;this.#y=+y}get x(){return this.#x}set x(value){this.#x=+value}get y(){return this.#y}set y(value){this.#y=+value}equals(p){return this.#x===p.#x&&this.#y===p.#y}toString(){return`Point<${this.#x},${this.#y}>`}}
```

## prints {"mode":"copy"}: code

```
class Point {
  #x = 1;
  #y = 2;

  constructor(x = 0, y = 0) {
    this.#x = +x;
    this.#y = +y;
  }

  get x() { return this.#x }
  set x(value) { this.#x = +value }

  get y() { return this.#y }
  set y(value) { this.#y = +value }

  equals(p) { return this.#x === p.#x && this.#y === p.#y }

  toString() { return `Point<${ this.#x },${ this.#y }>` }
}

```
