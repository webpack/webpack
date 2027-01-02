## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] var[13,16] name[17,18] =[18,19] num[19,20] ;[20,21] for[21,24] ([24,25] ;[25,26] name[26,27] </>/<=/>=[27,28] num[28,29] ;[29,30] name[30,31] ++/--[31,33] )[33,34] name[34,37] ([37,38] name[38,39] )[39,40] }[40,41] function[41,49] name[50,51] ([51,52] )[52,53] {[53,54] name[54,58] ([58,59] )[59,60] ;[60,61] for[61,64] ([64,65] ;[65,66] name[66,67] </>/<=/>=[67,68] name[68,69] ;[69,70] name[70,71] ++/--[71,73] )[73,74] name[74,77] ([77,78] )[78,79] }[79,80] function[80,88] name[89,90] ([90,91] )[91,92] {[92,93] var[93,96] name[97,98] =[98,99] num[99,100] ;[100,101] for[101,104] ([104,105] var[105,108] name[109,110] =[110,111] num[111,112] ;[112,113] ;[113,114] )[114,115] name[115,118] ([118,119] name[119,120] ++/--[120,122] ,[122,123] name[123,124] )[124,125] }[125,126] function[126,134] name[135,136] ([136,137] )[137,138] {[138,139] var[139,142] name[143,144] ;[144,145] for[145,148] ([148,149] name[149,150] =[150,151] name[151,154] ([154,155] )[155,156] ;[156,157] name[157,158] ;[158,159] name[159,160] =[160,161] name[161,162] .[162,163] name[163,167] )[167,168] name[168,171] ([171,172] name[172,173] )[173,174] }[174,175] function[175,183] name[184,185] ([185,186] )[186,187] {[187,188] var[188,191] name[192,193] ;[193,194] for[194,197] ([197,198] name[198,199] in[200,202] name[203,204] )[204,205] name[205,208] ([208,209] name[209,210] )[210,211] }[211,212] function[212,220] name[221,222] ([222,223] )[223,224] {[224,225] var[225,228] name[229,230] ;[230,231] for[231,234] ([234,235] name[235,236] name[237,239] name[240,241] )[241,242] name[242,245] ([245,246] name[246,247] )[247,248] }[248,249] function[249,257] name[258,259] ([259,260] )[260,261] {[261,262] if[262,264] ([264,265] name[265,266] )[266,267] {[267,268] var[268,271] name[272,273] ;[273,274] for[274,277] ([277,278] name[278,279] in[280,282] name[283,284] )[284,285] name[285,288] ([288,289] name[289,290] )[290,291] }[291,292] }[292,293] function[293,301] name[302,303] ([303,304] )[304,305] {[305,306] name[306,309] name[310,311] ;[311,312] for[312,315] ([315,316] name[316,317] =[317,318] num[318,319] ;[319,320] name[320,321] </>/<=/>=[321,322] num[322,323] ;[323,324] name[324,325] ++/--[325,327] )[327,328] name[328,331] ([331,332] name[332,333] )[333,334] }[334,335] end=335
```

## parses: tree

```
Program[0,335] sourceType="module"
  body[0]: FunctionDeclaration[0,41]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,41]
      body[0]: VariableDeclaration[13,21] kind="var"
        declarations: VariableDeclarator[17,20]
          id: Identifier[17,18] name="a"
          init: Literal[19,20] value=0 raw="0"
      body[1]: ForStatement[21,40]
        test: BinaryExpression[26,29] operator="<"
          left: Identifier[26,27] name="a"
          right: Literal[28,29] value=9 raw="9"
        update: UpdateExpression[30,33] operator="++"
          argument: Identifier[30,31] name="a"
        body: ExpressionStatement[34,40]
          expression: CallExpression[34,40]
            callee: Identifier[34,37] name="use"
            arguments: Identifier[38,39] name="a"
  body[1]: FunctionDeclaration[41,80]
    id: Identifier[50,51] name="h"
    body: BlockStatement[53,80]
      body[0]: ExpressionStatement[54,61]
        expression: CallExpression[54,60]
          callee: Identifier[54,58] name="init"
      body[1]: ForStatement[61,79]
        test: BinaryExpression[66,69] operator="<"
          left: Identifier[66,67] name="c"
          right: Identifier[68,69] name="b"
        update: UpdateExpression[70,73] operator="++"
          argument: Identifier[70,71] name="c"
        body: ExpressionStatement[74,79]
          expression: CallExpression[74,79]
            callee: Identifier[74,77] name="use"
  body[2]: FunctionDeclaration[80,126]
    id: Identifier[89,90] name="k"
    body: BlockStatement[92,126]
      body[0]: VariableDeclaration[93,101] kind="var"
        declarations: VariableDeclarator[97,100]
          id: Identifier[97,98] name="a"
          init: Literal[99,100] value=1 raw="1"
      body[1]: ForStatement[101,125]
        init: VariableDeclaration[105,112] kind="var"
          declarations: VariableDeclarator[109,112]
            id: Identifier[109,110] name="b"
            init: Literal[111,112] value=2 raw="2"
        body: ExpressionStatement[115,125]
          expression: CallExpression[115,125]
            callee: Identifier[115,118] name="use"
            arguments[0]: UpdateExpression[119,122] operator="++"
              argument: Identifier[119,120] name="a"
            arguments[1]: Identifier[123,124] name="b"
  body[3]: FunctionDeclaration[126,175]
    id: Identifier[135,136] name="m"
    body: BlockStatement[138,175]
      body[0]: VariableDeclaration[139,145] kind="var"
        declarations: VariableDeclarator[143,144]
          id: Identifier[143,144] name="a"
      body[1]: ForStatement[145,174]
        init: AssignmentExpression[149,156] operator="="
          left: Identifier[149,150] name="a"
          right: CallExpression[151,156]
            callee: Identifier[151,154] name="use"
        test: Identifier[157,158] name="a"
        update: AssignmentExpression[159,167] operator="="
          left: Identifier[159,160] name="a"
          right: MemberExpression[161,167]
            object: Identifier[161,162] name="a"
            property: Identifier[163,167] name="next"
        body: ExpressionStatement[168,174]
          expression: CallExpression[168,174]
            callee: Identifier[168,171] name="use"
            arguments: Identifier[172,173] name="a"
  body[4]: FunctionDeclaration[175,212]
    id: Identifier[184,185] name="n"
    body: BlockStatement[187,212]
      body[0]: VariableDeclaration[188,194] kind="var"
        declarations: VariableDeclarator[192,193]
          id: Identifier[192,193] name="a"
      body[1]: ForInStatement[194,211]
        left: Identifier[198,199] name="a"
        right: Identifier[203,204] name="b"
        body: ExpressionStatement[205,211]
          expression: CallExpression[205,211]
            callee: Identifier[205,208] name="use"
            arguments: Identifier[209,210] name="a"
  body[5]: FunctionDeclaration[212,249]
    id: Identifier[221,222] name="p"
    body: BlockStatement[224,249]
      body[0]: VariableDeclaration[225,231] kind="var"
        declarations: VariableDeclarator[229,230]
          id: Identifier[229,230] name="a"
      body[1]: ForOfStatement[231,248]
        left: Identifier[235,236] name="a"
        right: Identifier[240,241] name="b"
        body: ExpressionStatement[242,248]
          expression: CallExpression[242,248]
            callee: Identifier[242,245] name="use"
            arguments: Identifier[246,247] name="a"
  body[6]: FunctionDeclaration[249,293]
    id: Identifier[258,259] name="q"
    body: BlockStatement[261,293]
      body: IfStatement[262,292]
        test: Identifier[265,266] name="x"
        consequent: BlockStatement[267,292]
          body[0]: VariableDeclaration[268,274] kind="var"
            declarations: VariableDeclarator[272,273]
              id: Identifier[272,273] name="a"
          body[1]: ForInStatement[274,291]
            left: Identifier[278,279] name="a"
            right: Identifier[283,284] name="b"
            body: ExpressionStatement[285,291]
              expression: CallExpression[285,291]
                callee: Identifier[285,288] name="use"
                arguments: Identifier[289,290] name="a"
  body[7]: FunctionDeclaration[293,335]
    id: Identifier[302,303] name="r"
    body: BlockStatement[305,335]
      body[0]: VariableDeclaration[306,312] kind="let"
        declarations: VariableDeclarator[310,311]
          id: Identifier[310,311] name="a"
      body[1]: ForStatement[312,334]
        init: AssignmentExpression[316,319] operator="="
          left: Identifier[316,317] name="a"
          right: Literal[318,319] value=1 raw="1"
        test: BinaryExpression[320,323] operator="<"
          left: Identifier[320,321] name="a"
          right: Literal[322,323] value=9 raw="9"
        update: UpdateExpression[324,327] operator="++"
          argument: Identifier[324,325] name="a"
        body: ExpressionStatement[328,334]
          expression: CallExpression[328,334]
            callee: Identifier[328,331] name="use"
            arguments: Identifier[332,333] name="a"
```

## prints {"mode":"beautify"}: code

```
function f() {
  var a = 0;
  for (;a < 9; a++) use(a);
}
function h() {
  init();
  for (;c < b; c++) use();
}
function k() {
  var a = 1;
  for (var b = 2; ;) use(a++, b);
}
function m() {
  var a;
  for (a = use(); a; a = a.next) use(a);
}
function n() {
  var a;
  for (a in b) use(a);
}
function p() {
  var a;
  for (a of b) use(a);
}
function q() {
  if (x) {
    var a;
    for (a in b) use(a);
  }
}
function r() {
  let a;
  for (a = 1; a < 9; a++) use(a);
}
```

## prints {"mode":"minify"}: code

```
function f(){var a=0;for(;a<9;a++)use(a)}function h(){init();for(;c<b;c++)use()}function k(){var a=1;for(var b=2;;)use(a++,b)}function m(){var a;for(a=use();a;a=a.next)use(a)}function n(){var a;for(a in b)use(a)}function p(){var a;for(a of b)use(a)}function q(){if(x){var a;for(a in b)use(a)}}function r(){let a;for(a=1;a<9;a++)use(a)}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){for(var a=0;a<9;a++)use(a)}function h(){for(init();c<b;c++)use()}function k(){for(var a=1,n=2;;)use(a++,n)}function m(){for(var a=use();a;a=a.next)use(a)}function n(){for(var a in b)use(a)}function p(){for(var a of b)use(a)}function q(){if(x)for(var a in b)use(a)}function r(){let a=1;for(;a<9;a++)use(a)}
```

## prints {"mode":"copy"}: code

```
function f(){var a=0;for(;a<9;a++)use(a)}function h(){init();for(;c<b;c++)use()}function k(){var a=1;for(var b=2;;)use(a++,b)}function m(){var a;for(a=use();a;a=a.next)use(a)}function n(){var a;for(a in b)use(a)}function p(){var a;for(a of b)use(a)}function q(){if(x){var a;for(a in b)use(a)}}function r(){let a;for(a=1;a<9;a++)use(a)}
```
