## tokenizes: tokens

```
name[0,1] =[1,2] name[2,9] ([9,10] name[10,11] )[11,12] ;[12,13] name[13,14] ([14,15] name[15,22] ([22,23] !/~[23,24] name[24,25] )[25,26] )[26,27] ;[27,28] name[28,29] =[29,30] {[30,31] name[31,32] :[32,33] name[33,40] ([40,41] name[41,42] ?[42,43] name[43,44] </>/<=/>=[44,45] num[45,46] :[46,47] name[47,48] </>/<=/>=[48,49] num[49,50] )[50,51] }[51,52] ;[52,53] name[53,54] =[54,55] [[55,56] name[56,63] ([63,64] ([64,65] name[65,66] |[66,67] +/-[67,68] name[68,69] )[69,70] ==/!=/===/!==[70,73] num[73,74] )[74,75] ][75,76] ;[76,77] function[77,85] name[86,87] ([87,88] )[88,89] {[89,90] return[90,96] name[97,104] ([104,105] name[105,106] in[107,109] name[110,111] )[111,112] }[112,113] var[113,116] name[117,118] =[118,119] name[119,126] ([126,127] name[127,128] ?[128,129] !/~[129,130] num[130,131] :[131,132] !/~[132,133] num[133,134] )[134,135] ;[135,136] name[136,143] ([143,144] name[144,145] ?[145,146] num[146,147] :[147,148] !/~[148,149] num[149,150] )[150,151] ;[151,152] name[152,153] =[153,154] [[154,155] name[155,162] ([162,163] name[163,164] ?[164,165] true[165,169] :[169,170] false[170,175] )[175,176] ,[176,177] name[177,184] ([184,185] delete[185,191] name[192,193] .[193,194] name[194,195] )[195,196] ,[196,197] name[197,204] ([204,205] ([205,206] name[206,207] </>/<=/>=[207,208] num[208,209] )[209,210] )[210,211] ][211,212] end=212
```

## parses: tree

```
Program[0,212] sourceType="module"
  body[0]: ExpressionStatement[0,13]
    expression: AssignmentExpression[0,12] operator="="
      left: Identifier[0,1] name="a"
      right: CallExpression[2,12]
        callee: Identifier[2,9] name="Boolean"
        arguments: Identifier[10,11] name="b"
  body[1]: ExpressionStatement[13,28]
    expression: CallExpression[13,27]
      callee: Identifier[13,14] name="f"
      arguments: CallExpression[15,26]
        callee: Identifier[15,22] name="Boolean"
        arguments: UnaryExpression[23,25] prefix operator="!"
          argument: Identifier[24,25] name="b"
  body[2]: ExpressionStatement[28,53]
    expression: AssignmentExpression[28,52] operator="="
      left: Identifier[28,29] name="x"
      right: ObjectExpression[30,52]
        properties: Property[31,51] kind="init"
          key: Identifier[31,32] name="k"
          value: CallExpression[33,51]
            callee: Identifier[33,40] name="Boolean"
            arguments: ConditionalExpression[41,50]
              test: Identifier[41,42] name="b"
              consequent: BinaryExpression[43,46] operator=">"
                left: Identifier[43,44] name="c"
                right: Literal[45,46] value=0 raw="0"
              alternate: BinaryExpression[47,50] operator="<"
                left: Identifier[47,48] name="c"
                right: Literal[49,50] value=0 raw="0"
  body[3]: ExpressionStatement[53,77]
    expression: AssignmentExpression[53,76] operator="="
      left: Identifier[53,54] name="y"
      right: ArrayExpression[55,76]
        elements: CallExpression[56,75]
          callee: Identifier[56,63] name="Boolean"
          arguments: BinaryExpression[64,74] operator="!=="
            left: BinaryExpression[65,69] operator="|"
              left: Identifier[65,66] name="b"
              right: UnaryExpression[67,69] prefix operator="+"
                argument: Identifier[68,69] name="c"
            right: Literal[73,74] value=0 raw="0"
  body[4]: FunctionDeclaration[77,113]
    id: Identifier[86,87] name="g"
    body: BlockStatement[89,113]
      body: ReturnStatement[90,112]
        argument: CallExpression[97,112]
          callee: Identifier[97,104] name="Boolean"
          arguments: BinaryExpression[105,111] operator="in"
            left: Identifier[105,106] name="b"
            right: Identifier[110,111] name="c"
  body[5]: VariableDeclaration[113,136] kind="var"
    declarations: VariableDeclarator[117,135]
      id: Identifier[117,118] name="z"
      init: CallExpression[119,135]
        callee: Identifier[119,126] name="Boolean"
        arguments: ConditionalExpression[127,134]
          test: Identifier[127,128] name="b"
          consequent: UnaryExpression[129,131] prefix operator="!"
            argument: Literal[130,131] value=0 raw="0"
          alternate: UnaryExpression[132,134] prefix operator="!"
            argument: Literal[133,134] value=1 raw="1"
  body[6]: ExpressionStatement[136,152]
    expression: CallExpression[136,151]
      callee: Identifier[136,143] name="Boolean"
      arguments: ConditionalExpression[144,150]
        test: Identifier[144,145] name="b"
        consequent: Literal[146,147] value=1 raw="1"
        alternate: UnaryExpression[148,150] prefix operator="!"
          argument: Literal[149,150] value=1 raw="1"
  body[7]: ExpressionStatement[152,212]
    expression: AssignmentExpression[152,212] operator="="
      left: Identifier[152,153] name="u"
      right: ArrayExpression[154,212]
        elements[0]: CallExpression[155,176]
          callee: Identifier[155,162] name="Boolean"
          arguments: ConditionalExpression[163,175]
            test: Identifier[163,164] name="c"
            consequent: Literal[165,169] value=true raw="true"
            alternate: Literal[170,175] value=false raw="false"
        elements[1]: CallExpression[177,196]
          callee: Identifier[177,184] name="Boolean"
          arguments: UnaryExpression[185,195] prefix operator="delete"
            argument: MemberExpression[192,195]
              object: Identifier[192,193] name="b"
              property: Identifier[194,195] name="c"
        elements[2]: CallExpression[197,211]
          callee: Identifier[197,204] name="Boolean"
          arguments: BinaryExpression[206,209] operator=">"
            left: Identifier[206,207] name="b"
            right: Literal[208,209] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
a = Boolean(b);
f(Boolean(!b));
x = { k: Boolean(b ? c > 0 : c < 0) };
y = [Boolean((b | +c) !== 0)];
function g() {
  return Boolean(b in c);
}
var z = Boolean(b ? !0 : !1);
Boolean(b ? 1 : !1);
u = [Boolean(c ? true : false), Boolean(delete b.c), Boolean(b > 1)];
```

## prints {"mode":"minify"}: code

```
a=Boolean(b);f(Boolean(!b));x={k:Boolean(b?c>0:c<0)};y=[Boolean((b|+c)!==0)];function g(){return Boolean(b in c)}var z=Boolean(b?!0:!1);Boolean(b?1:!1);u=[Boolean(c?true:false),Boolean(delete b.c),Boolean(b>1)];
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false,"format":{"comments":"some"}}: code

```
a=!!b,f(!b),x={k:b?c>0:c<0},y=[!!(b|+c)];function g(){return b in c}var z=!!b;b,u=[!!c,delete b.c,b>1];
```

## prints {"mode":"copy"}: code

```
a=Boolean(b);f(Boolean(!b));x={k:Boolean(b?c>0:c<0)};y=[Boolean((b|+c)!==0)];function g(){return Boolean(b in c)}var z=Boolean(b?!0:!1);Boolean(b?1:!1);u=[Boolean(c?true:false),Boolean(delete b.c),Boolean((b>1))]
```
