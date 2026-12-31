## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] const[15,20] name[21,22] =[23,24] num[25,26] ;[26,27] name[28,29] ([29,30] name[30,31] ?[32,33] name[34,35] :[36,37] num[38,39] )[39,40] ;[40,41] name[42,43] ([43,44] !/~[44,45] name[45,46] ?[47,48] num[49,50] :[51,52] ([53,54] name[54,55] ,[55,56] num[57,58] )[58,59] )[59,60] ;[60,61] delete[62,68] ([69,70] name[70,71] ?[72,73] name[74,75] .[75,76] name[76,77] :[78,79] num[80,81] )[81,82] ;[82,83] ([84,85] name[85,86] ?[87,88] name[89,90] .[90,91] name[91,92] :[93,94] num[95,96] )[96,97] ([97,98] )[98,99] ;[99,100] ([101,102] name[102,103] ?[104,105] name[106,107] .[107,108] name[108,109] :[110,111] num[112,113] )[113,114] `[114,115] template[115,115] `[115,116] ;[116,117] typeof[118,124] ([125,126] name[126,127] ?[128,129] name[130,131] :[132,133] num[134,135] )[135,136] ;[136,137] name[138,139] ([139,140] name[140,141] ?[142,143] name[144,145] .[145,146] name[146,147] :[148,149] num[150,151] )[151,152] ;[152,153] name[154,155] ?[156,157] function[158,166] ([166,167] )[167,168] {[168,169] }[169,170] ([170,171] )[171,172] :[173,174] num[175,176] ;[176,177] name[178,179] ([179,180] name[180,181] ?[182,183] name[184,185] :[186,187] name[188,189] ([189,190] comment[190,198|192,196|190,192]/* num[199,200] )[200,201] )[201,202] ;[202,203] return[204,210] ([211,212] )[212,213] =>[214,216] name[217,218] ?[219,220] {[221,222] }[222,223] :[224,225] num[226,227] }[228,229] end=229
```

## parses: tree

```
Program[0,229] sourceType="module"
  body: FunctionDeclaration[0,229]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="o"
    body: BlockStatement[13,229]
      body[0]: VariableDeclaration[15,27] kind="const"
        declarations: VariableDeclarator[21,26]
          id: Identifier[21,22] name="T"
          init: Literal[25,26] value=1 raw="1"
      body[1]: ExpressionStatement[28,41]
        expression: CallExpression[28,40]
          callee: Identifier[28,29] name="g"
          arguments: ConditionalExpression[30,39]
            test: Identifier[30,31] name="T"
            consequent: Identifier[34,35] name="o"
            alternate: Literal[38,39] value=2 raw="2"
      body[2]: ExpressionStatement[42,61]
        expression: CallExpression[42,60]
          callee: Identifier[42,43] name="g"
          arguments: ConditionalExpression[44,59]
            test: UnaryExpression[44,46] prefix operator="!"
              argument: Identifier[45,46] name="T"
            consequent: Literal[49,50] value=1 raw="1"
            alternate: SequenceExpression[54,58]
              expressions[0]: Identifier[54,55] name="o"
              expressions[1]: Literal[57,58] value=2 raw="2"
      body[3]: ExpressionStatement[62,83]
        expression: UnaryExpression[62,82] prefix operator="delete"
          argument: ConditionalExpression[70,81]
            test: Identifier[70,71] name="T"
            consequent: MemberExpression[74,77]
              object: Identifier[74,75] name="o"
              property: Identifier[76,77] name="x"
            alternate: Literal[80,81] value=1 raw="1"
      body[4]: ExpressionStatement[84,100]
        expression: CallExpression[84,99]
          callee: ConditionalExpression[85,96]
            test: Identifier[85,86] name="T"
            consequent: MemberExpression[89,92]
              object: Identifier[89,90] name="o"
              property: Identifier[91,92] name="f"
            alternate: Literal[95,96] value=1 raw="1"
      body[5]: ExpressionStatement[101,117]
        expression: TaggedTemplateExpression[101,116]
          tag: ConditionalExpression[102,113]
            test: Identifier[102,103] name="T"
            consequent: MemberExpression[106,109]
              object: Identifier[106,107] name="o"
              property: Identifier[108,109] name="f"
            alternate: Literal[112,113] value=1 raw="1"
          quasi: TemplateLiteral[114,116]
            quasis: TemplateElement[115,115] value={"raw":"","cooked":""} tail
      body[6]: ExpressionStatement[118,137]
        expression: UnaryExpression[118,136] prefix operator="typeof"
          argument: ConditionalExpression[126,135]
            test: Identifier[126,127] name="T"
            consequent: Identifier[130,131] name="u"
            alternate: Literal[134,135] value=1 raw="1"
      body[7]: ExpressionStatement[138,153]
        expression: CallExpression[138,152]
          callee: Identifier[138,139] name="g"
          arguments: ConditionalExpression[140,151]
            test: Identifier[140,141] name="T"
            consequent: MemberExpression[144,147]
              object: Identifier[144,145] name="o"
              property: Identifier[146,147] name="f"
            alternate: Literal[150,151] value=1 raw="1"
      body[8]: ExpressionStatement[154,177]
        expression: ConditionalExpression[154,176]
          test: Identifier[154,155] name="T"
          consequent: CallExpression[158,172]
            callee: FunctionExpression[158,170]
              body: BlockStatement[168,170]
          alternate: Literal[175,176] value=1 raw="1"
      body[9]: ExpressionStatement[178,203]
        expression: CallExpression[178,202]
          callee: Identifier[178,179] name="g"
          arguments: ConditionalExpression[180,201]
            test: Identifier[180,181] name="T"
            consequent: Identifier[184,185] name="o"
            alternate: CallExpression[188,201]
              callee: Identifier[188,189] name="h"
              arguments: Literal[199,200] value=2 raw="2"
      body[10]: ReturnStatement[204,227]
        argument: ArrowFunctionExpression[211,227] expression
          body: ConditionalExpression[217,227]
            test: Identifier[217,218] name="T"
            consequent: ObjectExpression[221,223]
            alternate: Literal[226,227] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f(o) {
  const T = 1;
  g(T ? o : 2);
  g(!T ? 1 : (o, 2));
  delete (T ? o.x : 1);
  (T ? o.f : 1)();
  (T ? o.f : 1)``;
  typeof (T ? u : 1);
  g(T ? o.f : 1);
  T ? function () {}() : 1;
  g(T ? o : h(2));
  return () => T ? {} : 1;
}
```

## prints {"mode":"minify"}: code

```
function f(o){const T=1;g(T?o:2);g(!T?1:(o,2));delete(T?o.x:1);(T?o.f:1)();(T?o.f:1)``;typeof(T?u:1);g(T?o.f:1);T?function(){}():1;g(T?o:h(2));return()=>T?{}:1}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(o){return g(o),g(2),o.x,(0,o.f)(),(0,o.f)``,u,g(o.f),g(1?o:h(/*! c */2)),()=>({})}
```

## prints {"mode":"copy"}: code

```
function f(o){ const T = 1; g(T ? o : 2); g(!T ? 1 : (o, 2)); delete (T ? o.x : 1); (T ? o.f : 1)(); (T ? o.f : 1)``; typeof (T ? u : 1); g(T ? o.f : 1); T ? function(){}() : 1; g(T ? o : h(/*! c */ 2)); return () => T ? {} : 1 }
```
