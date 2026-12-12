## tokenizes: tokens

```
var[0,3] name[4,5] ;[5,6] function[7,15] name[16,17] ([17,18] )[18,19] {[20,21] }[21,22] name[23,30] .[30,31] name[31,34] ([34,35] void[35,39] num[40,41] ==/!=/===/!==[42,45] void[46,50] num[51,52] ,[52,53] void[54,58] num[59,60] ==/!=/===/!==[61,63] null[64,68] ,[68,69] null[70,74] ==/!=/===/!==[75,77] void[78,82] num[83,84] ,[84,85] void[86,90] num[91,92] ==/!=/===/!==[93,96] num[97,98] ,[98,99] void[100,104] num[105,106] ==/!=/===/!==[107,109] string[110,112|111,111]="" ,[112,113] name[114,123] ==/!=/===/!==[124,126] void[127,131] num[132,133] )[133,134] ;[134,135] name[136,143] .[143,144] name[144,147] ([147,148] string[148,152|149,151]="ab" [[152,153] num[153,154] ][154,155] ==/!=/===/!==[156,159] void[160,164] num[165,166] ,[166,167] typeof[168,174] [[175,176] ][176,177] [[177,178] num[178,179] ][179,180] ,[180,181] +/-[182,183] string[183,186|184,185]="a" [[186,187] num[187,188] ][188,189] ,[189,190] void[191,195] name[196,197] ([197,198] )[198,199] ==/!=/===/!==[200,203] void[204,208] num[209,210] ,[210,211] name[212,213] ==/!=/===/!==[214,217] void[218,222] num[223,224] )[224,225] ;[225,226] end=227
```

## parses: tree

```
Program[0,227] sourceType="module"
  body[0]: VariableDeclaration[0,6] kind="var"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="x"
  body[1]: FunctionDeclaration[7,22]
    id: Identifier[16,17] name="f"
    body: BlockStatement[20,22]
  body[2]: ExpressionStatement[23,135]
    expression: CallExpression[23,134]
      callee: MemberExpression[23,34]
        object: Identifier[23,30] name="console"
        property: Identifier[31,34] name="log"
      arguments[0]: BinaryExpression[35,52] operator="==="
        left: UnaryExpression[35,41] prefix operator="void"
          argument: Literal[40,41] value=0 raw="0"
        right: UnaryExpression[46,52] prefix operator="void"
          argument: Literal[51,52] value=0 raw="0"
      arguments[1]: BinaryExpression[54,68] operator="=="
        left: UnaryExpression[54,60] prefix operator="void"
          argument: Literal[59,60] value=0 raw="0"
        right: Literal[64,68] raw="null"
      arguments[2]: BinaryExpression[70,84] operator="!="
        left: Literal[70,74] raw="null"
        right: UnaryExpression[78,84] prefix operator="void"
          argument: Literal[83,84] value=0 raw="0"
      arguments[3]: BinaryExpression[86,98] operator="!=="
        left: UnaryExpression[86,92] prefix operator="void"
          argument: Literal[91,92] value=0 raw="0"
        right: Literal[97,98] value=1 raw="1"
      arguments[4]: BinaryExpression[100,112] operator="=="
        left: UnaryExpression[100,106] prefix operator="void"
          argument: Literal[105,106] value=0 raw="0"
        right: Literal[110,112] raw="\"\""
      arguments[5]: BinaryExpression[114,133] operator="=="
        left: Identifier[114,123] name="undefined"
        right: UnaryExpression[127,133] prefix operator="void"
          argument: Literal[132,133] value=0 raw="0"
  body[3]: ExpressionStatement[136,226]
    expression: CallExpression[136,225]
      callee: MemberExpression[136,147]
        object: Identifier[136,143] name="console"
        property: Identifier[144,147] name="log"
      arguments[0]: BinaryExpression[148,166] operator="==="
        left: MemberExpression[148,155] computed
          object: Literal[148,152] value="ab" raw="\"ab\""
          property: Literal[153,154] value=5 raw="5"
        right: UnaryExpression[160,166] prefix operator="void"
          argument: Literal[165,166] value=0 raw="0"
      arguments[1]: UnaryExpression[168,180] prefix operator="typeof"
        argument: MemberExpression[175,180] computed
          object: ArrayExpression[175,177]
          property: Literal[178,179] value=1 raw="1"
      arguments[2]: UnaryExpression[182,189] prefix operator="+"
        argument: MemberExpression[183,189] computed
          object: Literal[183,186] value="a" raw="\"a\""
          property: Literal[187,188] value=3 raw="3"
      arguments[3]: BinaryExpression[191,210] operator="==="
        left: UnaryExpression[191,199] prefix operator="void"
          argument: CallExpression[196,199]
            callee: Identifier[196,197] name="f"
        right: UnaryExpression[204,210] prefix operator="void"
          argument: Literal[209,210] value=0 raw="0"
      arguments[4]: BinaryExpression[212,224] operator="==="
        left: Identifier[212,213] name="x"
        right: UnaryExpression[218,224] prefix operator="void"
          argument: Literal[223,224] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
var x;
function f() {}
console.log(
  void 0 === void 0,
  void 0 == null,
  null != void 0,
  void 0 !== 1,
  void 0 == "",
  undefined == void 0
);
console.log(
  "ab"[5] === void 0,
  typeof [][1],
  +"a"[3],
  void f() === void 0,
  x === void 0
);
```

## prints {"mode":"minify"}: code

```
var x;function f(){}console.log(void 0===void 0,void 0==null,null!=void 0,void 0!==1,void 0=="",undefined==void 0);console.log("ab"[5]===void 0,typeof[][1],+"a"[3],void f()===void 0,x===void 0);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var x;function f(){}console.log(!0,!0,!1,!0,!1,!0),console.log(!0,"undefined",NaN,void f()===void 0,x===void 0);
```

## prints {"mode":"copy"}: code

```
var x;
function f() {}
console.log(void 0 === void 0, void 0 == null, null != void 0, void 0 !== 1, void 0 == "", undefined == void 0);
console.log("ab"[5] === void 0, typeof [][1], +"a"[3], void f() === void 0, x === void 0);

```
