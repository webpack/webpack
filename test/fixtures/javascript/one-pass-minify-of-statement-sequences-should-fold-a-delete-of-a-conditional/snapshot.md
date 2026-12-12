## tokenizes: tokens

```
var[0,3] name[4,5] =[5,6] {[6,7] name[7,8] :[8,9] num[9,10] }[10,11] ;[11,12] function[12,20] name[21,22] ([22,23] )[23,24] {[24,25] name[25,32] .[32,33] name[33,36] ([36,37] string[37,40|38,39]="y" )[40,41] }[41,42] name[42,49] .[49,50] name[50,53] ([53,54] delete[54,60] ([60,61] num[61,62] ?[62,63] void[63,67] num[68,69] :[69,70] name[70,71] )[71,72] ,[72,73] delete[73,79] ([79,80] num[80,81] ?[81,82] name[82,83] :[83,84] void[84,88] num[89,90] )[90,91] ,[91,92] delete[92,98] ([98,99] num[99,100] ?[100,101] num[101,102] :[102,103] name[103,104] )[104,105] ,[105,106] delete[106,112] ([112,113] num[113,114] ?[114,115] name[115,116] .[116,117] name[117,118] :[118,119] num[119,120] )[120,121] ,[121,122] name[122,123] .[123,124] name[124,125] ,[125,126] delete[126,132] ([132,133] num[133,134] ?[134,135] name[135,136] ([136,137] )[137,138] :[138,139] num[139,140] )[140,141] )[141,142] end=142
```

## parses: tree

```
Program[0,142] sourceType="module"
  body[0]: VariableDeclaration[0,12] kind="var"
    declarations: VariableDeclarator[4,11]
      id: Identifier[4,5] name="o"
      init: ObjectExpression[6,11]
        properties: Property[7,10] kind="init"
          key: Identifier[7,8] name="p"
          value: Literal[9,10] value=1 raw="1"
  body[1]: FunctionDeclaration[12,42]
    id: Identifier[21,22] name="y"
    body: BlockStatement[24,42]
      body: ExpressionStatement[25,41]
        expression: CallExpression[25,41]
          callee: MemberExpression[25,36]
            object: Identifier[25,32] name="console"
            property: Identifier[33,36] name="log"
          arguments: Literal[37,40] value="y" raw="\"y\""
  body[2]: ExpressionStatement[42,142]
    expression: CallExpression[42,142]
      callee: MemberExpression[42,53]
        object: Identifier[42,49] name="console"
        property: Identifier[50,53] name="log"
      arguments[0]: UnaryExpression[54,72] prefix operator="delete"
        argument: ConditionalExpression[61,71]
          test: Literal[61,62] value=1 raw="1"
          consequent: UnaryExpression[63,69] prefix operator="void"
            argument: Literal[68,69] value=0 raw="0"
          alternate: Identifier[70,71] name="x"
      arguments[1]: UnaryExpression[73,91] prefix operator="delete"
        argument: ConditionalExpression[80,90]
          test: Literal[80,81] value=0 raw="0"
          consequent: Identifier[82,83] name="x"
          alternate: UnaryExpression[84,90] prefix operator="void"
            argument: Literal[89,90] value=0 raw="0"
      arguments[2]: UnaryExpression[92,105] prefix operator="delete"
        argument: ConditionalExpression[99,104]
          test: Literal[99,100] value=1 raw="1"
          consequent: Literal[101,102] value=2 raw="2"
          alternate: Identifier[103,104] name="x"
      arguments[3]: UnaryExpression[106,121] prefix operator="delete"
        argument: ConditionalExpression[113,120]
          test: Literal[113,114] value=1 raw="1"
          consequent: MemberExpression[115,118]
            object: Identifier[115,116] name="o"
            property: Identifier[117,118] name="p"
          alternate: Literal[119,120] value=2 raw="2"
      arguments[4]: MemberExpression[122,125]
        object: Identifier[122,123] name="o"
        property: Identifier[124,125] name="p"
      arguments[5]: UnaryExpression[126,141] prefix operator="delete"
        argument: ConditionalExpression[133,140]
          test: Literal[133,134] value=1 raw="1"
          consequent: CallExpression[135,138]
            callee: Identifier[135,136] name="y"
          alternate: Literal[139,140] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
var o = { p: 1 };
function y() {
  console.log("y");
}
console.log(
  delete (1 ? void 0 : x),
  delete (0 ? x : void 0),
  delete (1 ? 2 : x),
  delete (1 ? o.p : 2),
  o.p,
  delete (1 ? y() : 2)
);
```

## prints {"mode":"minify"}: code

```
var o={p:1};function y(){console.log("y")}console.log(delete(1?void 0:x),delete(0?x:void 0),delete(1?2:x),delete(1?o.p:2),o.p,delete(1?y():2));
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
var o={p:1};function y(){console.log("y")}console.log(!0,!0,!0,(o.p,!0),o.p,(y(),!0));
```

## prints {"mode":"copy"}: code

```
var o={p:1};function y(){console.log("y")}console.log(delete(1?void 0:x),delete(0?x:void 0),delete(1?2:x),delete(1?o.p:2),o.p,delete(1?y():2))
```
