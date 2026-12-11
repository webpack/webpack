## tokenizes: tokens

```
name[0,1] =[1,2] ([2,3] num[3,4] ,[4,5] num[5,6] )[6,7] ;[7,8] name[8,11] name[12,13] =[13,14] ([14,15] num[15,16] ,[16,17] name[17,18] [[18,19] name[19,20] ][20,21] )[21,22] ;[22,23] name[23,24] ([24,25] ([25,26] num[26,27] ,[27,28] num[28,29] )[29,30] ,[30,31] ...[31,34] ([34,35] num[35,36] ,[36,37] name[37,38] )[38,39] )[39,40] ;[40,41] name[41,42] =[42,43] [[43,44] ([44,45] num[45,46] ,[46,47] ([47,48] )[48,49] =>[49,51] num[51,52] )[52,53] ][53,54] ;[54,55] name[55,56] =[56,57] {[57,58] name[58,59] :[59,60] ([60,61] num[61,62] ,[62,63] name[63,64] ?[64,65] name[65,66] :[66,67] name[67,68] )[68,69] ,[69,70] [[70,71] ([71,72] num[72,73] ,[73,74] name[74,75] )[75,76] ][76,77] :[77,78] num[78,79] ,[79,80] name[80,81] :[81,82] ([82,83] num[83,84] ,[84,85] ([85,86] )[86,87] =>[87,89] num[89,90] )[90,91] ,[91,92] name[92,93] :[93,94] ([94,95] num[95,96] ,[96,97] class[97,102] {[102,103] }[103,104] )[104,105] }[105,106] ;[106,107] name[107,108] =[108,109] `[109,110] template[110,110] ${[110,112] ([112,113] num[113,114] ,[114,115] name[115,116] )[116,117] }[117,118] template[118,118] `[118,119] ;[119,120] name[120,121] =[121,122] ([122,123] num[123,124] ,[124,125] ([125,126] )[126,127] =>[127,129] num[129,130] )[130,131] ;[131,132] for[132,135] ([135,136] var[136,139] name[140,141] =[141,142] ([142,143] num[143,144] ,[144,145] name[145,146] in[147,149] name[150,151] )[151,152] ;[152,153] ;[153,154] )[154,155] ;[155,156] end=156
```

## parses: tree

```
Program[0,156] sourceType="module"
  body[0]: ExpressionStatement[0,8]
    expression: AssignmentExpression[0,7] operator="="
      left: Identifier[0,1] name="x"
      right: SequenceExpression[3,6]
        expressions[0]: Literal[3,4] value=3 raw="3"
        expressions[1]: Literal[5,6] value=6 raw="6"
  body[1]: VariableDeclaration[8,23] kind="let"
    declarations: VariableDeclarator[12,22]
      id: Identifier[12,13] name="y"
      init: SequenceExpression[15,21]
        expressions[0]: Literal[15,16] value=2 raw="2"
        expressions[1]: MemberExpression[17,21] computed
          object: Identifier[17,18] name="a"
          property: Identifier[19,20] name="b"
  body[2]: ExpressionStatement[23,41]
    expression: CallExpression[23,40]
      callee: Identifier[23,24] name="f"
      arguments[0]: SequenceExpression[26,29]
        expressions[0]: Literal[26,27] value=1 raw="1"
        expressions[1]: Literal[28,29] value=2 raw="2"
      arguments[1]: SpreadElement[31,39]
        argument: SequenceExpression[35,38]
          expressions[0]: Literal[35,36] value=0 raw="0"
          expressions[1]: Identifier[37,38] name="c"
  body[3]: ExpressionStatement[41,55]
    expression: AssignmentExpression[41,54] operator="="
      left: Identifier[41,42] name="z"
      right: ArrayExpression[43,54]
        elements: SequenceExpression[45,52]
          expressions[0]: Literal[45,46] value=1 raw="1"
          expressions[1]: ArrowFunctionExpression[47,52] expression
            body: Literal[51,52] value=1 raw="1"
  body[4]: ExpressionStatement[55,107]
    expression: AssignmentExpression[55,106] operator="="
      left: Identifier[55,56] name="w"
      right: ObjectExpression[57,106]
        properties[0]: Property[58,69] kind="init"
          key: Identifier[58,59] name="a"
          value: SequenceExpression[61,68]
            expressions[0]: Literal[61,62] value=1 raw="1"
            expressions[1]: ConditionalExpression[63,68]
              test: Identifier[63,64] name="b"
              consequent: Identifier[65,66] name="c"
              alternate: Identifier[67,68] name="d"
        properties[1]: Property[70,79] computed kind="init"
          key: SequenceExpression[72,75]
            expressions[0]: Literal[72,73] value=1 raw="1"
            expressions[1]: Identifier[74,75] name="e"
          value: Literal[78,79] value=1 raw="1"
        properties[2]: Property[80,91] kind="init"
          key: Identifier[80,81] name="b"
          value: SequenceExpression[83,90]
            expressions[0]: Literal[83,84] value=1 raw="1"
            expressions[1]: ArrowFunctionExpression[85,90] expression
              body: Literal[89,90] value=1 raw="1"
        properties[3]: Property[92,105] kind="init"
          key: Identifier[92,93] name="c"
          value: SequenceExpression[95,104]
            expressions[0]: Literal[95,96] value=1 raw="1"
            expressions[1]: ClassExpression[97,104]
              body: ClassBody[102,104]
  body[5]: ExpressionStatement[107,120]
    expression: AssignmentExpression[107,119] operator="="
      left: Identifier[107,108] name="v"
      right: TemplateLiteral[109,119]
        quasis[0]: TemplateElement[110,110] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[118,118] value={"raw":"","cooked":""} tail
        expressions: SequenceExpression[113,116]
          expressions[0]: Literal[113,114] value=1 raw="1"
          expressions[1]: Identifier[115,116] name="a"
  body[6]: ExpressionStatement[120,132]
    expression: AssignmentExpression[120,131] operator="="
      left: Identifier[120,121] name="u"
      right: SequenceExpression[123,130]
        expressions[0]: Literal[123,124] value=1 raw="1"
        expressions[1]: ArrowFunctionExpression[125,130] expression
          body: Literal[129,130] value=1 raw="1"
  body[7]: ForStatement[132,156]
    init: VariableDeclaration[136,152] kind="var"
      declarations: VariableDeclarator[140,152]
        id: Identifier[140,141] name="t"
        init: SequenceExpression[143,151]
          expressions[0]: Literal[143,144] value=1 raw="1"
          expressions[1]: BinaryExpression[145,151] operator="in"
            left: Identifier[145,146] name="a"
            right: Identifier[150,151] name="b"
    body: EmptyStatement[155,156]
```

## prints {"mode":"beautify"}: code

```
x = (3, 6);
let y = (2, a[b]);
f((1, 2), ...(0, c));
z = [(1, () => 1)];
w = { a: (1, b ? c : d), [(1, e)]: 1, b: (1, () => 1), c: (1, class {}) };
v = `${1, a}`;
u = (1, () => 1);
for (var t = (1, a in b); ;) ;
```

## prints {"mode":"minify"}: code

```
x=(3,6);let y=(2,a[b]);f((1,2),...(0,c));z=[(1,()=>1)];w={a:(1,b?c:d),[(1,e)]:1,b:(1,()=>1),c:(1,class{})};v=`${1,a}`;u=(1,()=>1);for(var t=(1,a in b);;);
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x=6;let y=a[b];f(2,...c),z=[()=>1],w={a:b?c:d,[e]:1,b:()=>1,c:class{}},v=`${a}`,u=()=>1;for(var t=(1,a in b);;);
```

## prints {"mode":"copy"}: code

```
x=(3,6);let y=(2,a[b]);f((1,2),...(0,c));z=[(1,()=>1)];w={a:(1,b?c:d),[(1,e)]:1,b:(1,()=>1),c:(1,class{})};v=`${(1,a)}`;u=(1,()=>1);for(var t=(1,a in b);;);
```
