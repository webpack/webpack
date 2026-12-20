## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] name[6,7] :[7,8] {[9,10] name[11,12] :[12,13] num[14,15] }[16,17] ,[17,18] name[19,20] :[20,21] function[22,30] ([31,32] )[32,33] {[34,35] }[35,36] }[37,38] .[38,39] name[39,40] ;[40,41] name[42,43] =[44,45] [[46,47] {[47,48] name[49,50] :[50,51] num[52,53] }[54,55] ][55,56] [[56,57] num[57,58] ][58,59] ;[59,60] name[61,62] =[63,64] {[65,66] name[67,68] :[68,69] {[70,71] name[72,73] :[73,74] name[75,76] ([76,77] )[77,78] }[79,80] }[81,82] .[82,83] name[83,84] ;[84,85] name[86,87] =[88,89] `[90,91] template[91,91] ${[91,93] {[93,94] name[95,96] :[96,97] {[98,99] name[100,101] :[101,102] num[103,104] }[105,106] }[107,108] .[108,109] name[109,110] }[110,111] template[111,111] `[111,112] ;[112,113] ([114,115] {[115,116] name[117,118] :[118,119] {[120,121] name[122,123] :[123,124] num[125,126] }[127,128] }[129,130] )[130,131] .[131,132] name[132,133] ;[133,134] name[135,136] =[137,138] ([139,140] )[140,141] =>[142,144] ([145,146] {[146,147] name[148,149] :[149,150] {[151,152] name[153,154] :[154,155] num[156,157] }[158,159] }[160,161] )[161,162] .[162,163] name[163,164] ;[164,165] name[166,167] =[168,169] {[170,171] name[172,173] :[173,174] {[175,176] name[177,178] ([178,179] )[179,180] {[181,182] return[183,189] this[190,194] ;[194,195] }[196,197] }[198,199] }[200,201] .[201,202] name[202,203] .[203,204] name[204,205] ([205,206] )[206,207] ;[207,208] delete[209,215] {[216,217] name[218,219] :[219,220] {[221,222] name[223,224] :[224,225] num[226,227] }[228,229] }[230,231] .[231,232] name[232,233] ;[233,234] [[235,236] {[236,237] name[238,239] :[239,240] name[241,242] ([242,243] )[243,244] }[245,246] ][246,247] [[247,248] num[248,249] ][249,250] .[250,251] name[251,252] ;[252,253] end=254
```

## parses: tree

```
Program[0,254] sourceType="module"
  body[0]: ExpressionStatement[0,41]
    expression: AssignmentExpression[0,40] operator="="
      left: Identifier[0,1] name="x"
      right: MemberExpression[4,40]
        object: ObjectExpression[4,38]
          properties[0]: Property[6,17] kind="init"
            key: Identifier[6,7] name="a"
            value: ObjectExpression[9,17]
              properties: Property[11,15] kind="init"
                key: Identifier[11,12] name="b"
                value: Literal[14,15] value=1 raw="1"
          properties[1]: Property[19,36] kind="init"
            key: Identifier[19,20] name="b"
            value: FunctionExpression[22,36]
              body: BlockStatement[34,36]
        property: Identifier[39,40] name="a"
  body[1]: ExpressionStatement[42,60]
    expression: AssignmentExpression[42,59] operator="="
      left: Identifier[42,43] name="y"
      right: MemberExpression[46,59] computed
        object: ArrayExpression[46,56]
          elements: ObjectExpression[47,55]
            properties: Property[49,53] kind="init"
              key: Identifier[49,50] name="b"
              value: Literal[52,53] value=1 raw="1"
        property: Literal[57,58] value=0 raw="0"
  body[2]: ExpressionStatement[61,85]
    expression: AssignmentExpression[61,84] operator="="
      left: Identifier[61,62] name="z"
      right: MemberExpression[65,84]
        object: ObjectExpression[65,82]
          properties: Property[67,80] kind="init"
            key: Identifier[67,68] name="a"
            value: ObjectExpression[70,80]
              properties: Property[72,78] kind="init"
                key: Identifier[72,73] name="b"
                value: CallExpression[75,78]
                  callee: Identifier[75,76] name="g"
        property: Identifier[83,84] name="a"
  body[3]: ExpressionStatement[86,113]
    expression: AssignmentExpression[86,112] operator="="
      left: Identifier[86,87] name="w"
      right: TemplateLiteral[90,112]
        quasis[0]: TemplateElement[91,91] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[111,111] value={"raw":"","cooked":""} tail
        expressions: MemberExpression[93,110]
          object: ObjectExpression[93,108]
            properties: Property[95,106] kind="init"
              key: Identifier[95,96] name="a"
              value: ObjectExpression[98,106]
                properties: Property[100,104] kind="init"
                  key: Identifier[100,101] name="b"
                  value: Literal[103,104] value=1 raw="1"
          property: Identifier[109,110] name="a"
  body[4]: ExpressionStatement[114,134]
    expression: MemberExpression[114,133]
      object: ObjectExpression[115,130]
        properties: Property[117,128] kind="init"
          key: Identifier[117,118] name="a"
          value: ObjectExpression[120,128]
            properties: Property[122,126] kind="init"
              key: Identifier[122,123] name="b"
              value: Literal[125,126] value=1 raw="1"
      property: Identifier[132,133] name="a"
  body[5]: ExpressionStatement[135,165]
    expression: AssignmentExpression[135,164] operator="="
      left: Identifier[135,136] name="f"
      right: ArrowFunctionExpression[139,164] expression
        body: MemberExpression[145,164]
          object: ObjectExpression[146,161]
            properties: Property[148,159] kind="init"
              key: Identifier[148,149] name="a"
              value: ObjectExpression[151,159]
                properties: Property[153,157] kind="init"
                  key: Identifier[153,154] name="b"
                  value: Literal[156,157] value=1 raw="1"
          property: Identifier[163,164] name="a"
  body[6]: ExpressionStatement[166,208]
    expression: AssignmentExpression[166,207] operator="="
      left: Identifier[166,167] name="v"
      right: CallExpression[170,207]
        callee: MemberExpression[170,205]
          object: MemberExpression[170,203]
            object: ObjectExpression[170,201]
              properties: Property[172,199] kind="init"
                key: Identifier[172,173] name="a"
                value: ObjectExpression[175,199]
                  properties: Property[177,197] method kind="init"
                    key: Identifier[177,178] name="b"
                    value: FunctionExpression[178,197]
                      body: BlockStatement[181,197]
                        body: ReturnStatement[183,195]
                          argument: ThisExpression[190,194]
            property: Identifier[202,203] name="a"
          property: Identifier[204,205] name="b"
  body[7]: ExpressionStatement[209,234]
    expression: UnaryExpression[209,233] prefix operator="delete"
      argument: MemberExpression[216,233]
        object: ObjectExpression[216,231]
          properties: Property[218,229] kind="init"
            key: Identifier[218,219] name="a"
            value: ObjectExpression[221,229]
              properties: Property[223,227] kind="init"
                key: Identifier[223,224] name="b"
                value: Literal[226,227] value=1 raw="1"
        property: Identifier[232,233] name="a"
  body[8]: ExpressionStatement[235,253]
    expression: MemberExpression[235,252]
      object: MemberExpression[235,250] computed
        object: ArrayExpression[235,247]
          elements: ObjectExpression[236,246]
            properties: Property[238,244] kind="init"
              key: Identifier[238,239] name="b"
              value: CallExpression[241,244]
                callee: Identifier[241,242] name="g"
        property: Literal[248,249] value=0 raw="0"
      property: Identifier[251,252] name="c"
```

## prints {"mode":"beautify"}: code

```
x = { a: { b: 1 }, b: function () {} }.a;
y = [{ b: 1 }][0];
z = { a: { b: g() } }.a;
w = `${{ a: { b: 1 } }.a}`;
({ a: { b: 1 } }).a;
f = () => ({ a: { b: 1 } }.a);
v =
  {
    a: {
      b() {
        return this;
      },
    },
  }.a
    .b();
delete { a: { b: 1 } }.a;
[{ b: g() }][0].c;
```

## prints {"mode":"minify"}: code

```
x={a:{b:1},b:function(){}}.a;y=[{b:1}][0];z={a:{b:g()}}.a;w=`${{a:{b:1}}.a}`;({a:{b:1}}).a;f=()=>({a:{b:1}}.a);v={a:{b(){return this}}}.a.b();delete{a:{b:1}}.a;[{b:g()}][0].c;
```

## prints {"mode":"minify","compress":{},"mangle":{"toplevel":false}}: code

```
x={b:1},y={b:1},z={b:g()},w=`${{b:1}}`,f=()=>({a:{b:1}}.a),v={b(){return this}}.b(),[{b:g()}][0].c;
```

## prints {"mode":"copy"}: code

```
x = { a: { b: 1 }, b: function () {} }.a;
y = [{ b: 1 }][0];
z = { a: { b: g() } }.a;
w = `${{ a: { b: 1 } }.a}`;
({ a: { b: 1 } }).a;
f = () => ({ a: { b: 1 } }).a;
v = { a: { b() { return this; } } }.a.b();
delete { a: { b: 1 } }.a;
[{ b: g() }][0].c;

```
