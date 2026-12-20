## tokenizes: tokens

```
var[0,3] name[4,5] =[5,6] [[6,7] ][7,8] ;[8,9] function[9,17] name[18,19] ([19,20] name[20,21] )[21,22] {[22,23] name[23,24] .[24,25] name[25,29] ([29,30] name[30,31] )[31,32] ;[32,33] return[33,39] name[40,41] }[41,42] function[42,50] name[51,52] ([52,53] name[53,54] ,[54,55] name[55,56] )[56,57] {[57,58] if[58,60] ([60,61] name[61,62] ([62,63] name[63,64] )[64,65] )[65,66] {[66,67] if[67,69] ([69,70] name[70,71] ([71,72] name[72,73] )[73,74] )[74,75] name[75,76] .[76,77] name[77,81] ([81,82] string[82,85|83,84]="c" )[85,86] ;[86,87] else[87,91] name[92,93] .[93,94] name[94,98] ([98,99] string[99,102|100,101]="d" )[102,103] }[103,104] else[104,108] name[109,110] .[110,111] name[111,115] ([115,116] string[116,119|117,118]="d" )[119,120] ;[120,121] if[121,123] ([123,124] name[124,125] ([125,126] name[126,127] )[127,128] )[128,129] name[129,130] .[130,131] name[131,135] ([135,136] string[136,139|137,138]="c" )[139,140] ;[140,141] else[141,145] if[146,148] ([148,149] name[149,150] ([150,151] name[151,152] )[152,153] )[153,154] name[154,155] .[155,156] name[156,160] ([160,161] string[161,164|162,163]="c" )[164,165] ;[165,166] else[166,170] name[171,172] .[172,173] name[173,177] ([177,178] string[178,181|179,180]="d" )[181,182] ;[182,183] if[183,185] ([185,186] name[186,187] ([187,188] name[188,189] )[189,190] )[190,191] {[191,192] if[192,194] ([194,195] name[195,196] ([196,197] name[197,198] )[198,199] )[199,200] name[200,201] .[201,202] name[202,206] ([206,207] string[207,210|208,209]="c" )[210,211] ;[211,212] else[212,216] name[217,218] .[218,219] name[219,223] ([223,224] string[224,227|225,226]="d" )[227,228] }[228,229] else[229,233] name[234,235] .[235,236] name[236,240] ([240,241] string[241,244|242,243]="e" )[244,245] ;[245,246] var[246,249] name[250,251] ;[251,252] if[252,254] ([254,255] name[255,256] ([256,257] name[257,258] )[258,259] )[259,260] {[260,261] if[261,263] ([263,264] name[264,265] =[265,266] name[266,267] ([267,268] name[268,269] )[269,270] )[270,271] name[271,272] .[272,273] name[273,277] ([277,278] string[278,281|279,280]="c" )[281,282] ;[282,283] else[283,287] name[288,289] .[289,290] name[290,294] ([294,295] string[295,298|296,297]="d" )[298,299] }[299,300] else[300,304] name[305,306] .[306,307] name[307,311] ([311,312] string[312,315|313,314]="d" )[315,316] }[316,317] name[317,318] ([318,319] num[319,320] ,[320,321] num[321,322] )[322,323] ;[323,324] name[324,325] ([325,326] num[326,327] ,[327,328] num[328,329] )[329,330] ;[330,331] name[331,338] .[338,339] name[339,342] ([342,343] name[343,344] .[344,345] name[345,349] ([349,350] )[350,351] )[351,352] end=352
```

## parses: tree

```
Program[0,352] sourceType="module"
  body[0]: VariableDeclaration[0,9] kind="var"
    declarations: VariableDeclarator[4,8]
      id: Identifier[4,5] name="l"
      init: ArrayExpression[6,8]
  body[1]: FunctionDeclaration[9,42]
    id: Identifier[18,19] name="t"
    params: Identifier[20,21] name="v"
    body: BlockStatement[22,42]
      body[0]: ExpressionStatement[23,33]
        expression: CallExpression[23,32]
          callee: MemberExpression[23,29]
            object: Identifier[23,24] name="l"
            property: Identifier[25,29] name="push"
          arguments: Identifier[30,31] name="v"
      body[1]: ReturnStatement[33,41]
        argument: Identifier[40,41] name="v"
  body[2]: FunctionDeclaration[42,317]
    id: Identifier[51,52] name="f"
    params[0]: Identifier[53,54] name="a"
    params[1]: Identifier[55,56] name="b"
    body: BlockStatement[57,317]
      body[0]: IfStatement[58,121]
        test: CallExpression[61,65]
          callee: Identifier[61,62] name="t"
          arguments: Identifier[63,64] name="a"
        consequent: BlockStatement[66,104]
          body: IfStatement[67,103]
            test: CallExpression[70,74]
              callee: Identifier[70,71] name="t"
              arguments: Identifier[72,73] name="b"
            consequent: ExpressionStatement[75,87]
              expression: CallExpression[75,86]
                callee: MemberExpression[75,81]
                  object: Identifier[75,76] name="l"
                  property: Identifier[77,81] name="push"
                arguments: Literal[82,85] value="c" raw="\"c\""
            alternate: ExpressionStatement[92,103]
              expression: CallExpression[92,103]
                callee: MemberExpression[92,98]
                  object: Identifier[92,93] name="l"
                  property: Identifier[94,98] name="push"
                arguments: Literal[99,102] value="d" raw="\"d\""
        alternate: ExpressionStatement[109,121]
          expression: CallExpression[109,120]
            callee: MemberExpression[109,115]
              object: Identifier[109,110] name="l"
              property: Identifier[111,115] name="push"
            arguments: Literal[116,119] value="d" raw="\"d\""
      body[1]: IfStatement[121,183]
        test: CallExpression[124,128]
          callee: Identifier[124,125] name="t"
          arguments: Identifier[126,127] name="a"
        consequent: ExpressionStatement[129,141]
          expression: CallExpression[129,140]
            callee: MemberExpression[129,135]
              object: Identifier[129,130] name="l"
              property: Identifier[131,135] name="push"
            arguments: Literal[136,139] value="c" raw="\"c\""
        alternate: IfStatement[146,183]
          test: CallExpression[149,153]
            callee: Identifier[149,150] name="t"
            arguments: Identifier[151,152] name="b"
          consequent: ExpressionStatement[154,166]
            expression: CallExpression[154,165]
              callee: MemberExpression[154,160]
                object: Identifier[154,155] name="l"
                property: Identifier[156,160] name="push"
              arguments: Literal[161,164] value="c" raw="\"c\""
          alternate: ExpressionStatement[171,183]
            expression: CallExpression[171,182]
              callee: MemberExpression[171,177]
                object: Identifier[171,172] name="l"
                property: Identifier[173,177] name="push"
              arguments: Literal[178,181] value="d" raw="\"d\""
      body[2]: IfStatement[183,246]
        test: CallExpression[186,190]
          callee: Identifier[186,187] name="t"
          arguments: Identifier[188,189] name="a"
        consequent: BlockStatement[191,229]
          body: IfStatement[192,228]
            test: CallExpression[195,199]
              callee: Identifier[195,196] name="t"
              arguments: Identifier[197,198] name="b"
            consequent: ExpressionStatement[200,212]
              expression: CallExpression[200,211]
                callee: MemberExpression[200,206]
                  object: Identifier[200,201] name="l"
                  property: Identifier[202,206] name="push"
                arguments: Literal[207,210] value="c" raw="\"c\""
            alternate: ExpressionStatement[217,228]
              expression: CallExpression[217,228]
                callee: MemberExpression[217,223]
                  object: Identifier[217,218] name="l"
                  property: Identifier[219,223] name="push"
                arguments: Literal[224,227] value="d" raw="\"d\""
        alternate: ExpressionStatement[234,246]
          expression: CallExpression[234,245]
            callee: MemberExpression[234,240]
              object: Identifier[234,235] name="l"
              property: Identifier[236,240] name="push"
            arguments: Literal[241,244] value="e" raw="\"e\""
      body[3]: VariableDeclaration[246,252] kind="var"
        declarations: VariableDeclarator[250,251]
          id: Identifier[250,251] name="x"
      body[4]: IfStatement[252,316]
        test: CallExpression[255,259]
          callee: Identifier[255,256] name="t"
          arguments: Identifier[257,258] name="a"
        consequent: BlockStatement[260,300]
          body: IfStatement[261,299]
            test: AssignmentExpression[264,270] operator="="
              left: Identifier[264,265] name="x"
              right: CallExpression[266,270]
                callee: Identifier[266,267] name="t"
                arguments: Identifier[268,269] name="b"
            consequent: ExpressionStatement[271,283]
              expression: CallExpression[271,282]
                callee: MemberExpression[271,277]
                  object: Identifier[271,272] name="l"
                  property: Identifier[273,277] name="push"
                arguments: Literal[278,281] value="c" raw="\"c\""
            alternate: ExpressionStatement[288,299]
              expression: CallExpression[288,299]
                callee: MemberExpression[288,294]
                  object: Identifier[288,289] name="l"
                  property: Identifier[290,294] name="push"
                arguments: Literal[295,298] value="d" raw="\"d\""
        alternate: ExpressionStatement[305,316]
          expression: CallExpression[305,316]
            callee: MemberExpression[305,311]
              object: Identifier[305,306] name="l"
              property: Identifier[307,311] name="push"
            arguments: Literal[312,315] value="d" raw="\"d\""
  body[3]: ExpressionStatement[317,324]
    expression: CallExpression[317,323]
      callee: Identifier[317,318] name="f"
      arguments[0]: Literal[319,320] value=1 raw="1"
      arguments[1]: Literal[321,322] value=0 raw="0"
  body[4]: ExpressionStatement[324,331]
    expression: CallExpression[324,330]
      callee: Identifier[324,325] name="f"
      arguments[0]: Literal[326,327] value=0 raw="0"
      arguments[1]: Literal[328,329] value=1 raw="1"
  body[5]: ExpressionStatement[331,352]
    expression: CallExpression[331,352]
      callee: MemberExpression[331,342]
        object: Identifier[331,338] name="console"
        property: Identifier[339,342] name="log"
      arguments: CallExpression[343,351]
        callee: MemberExpression[343,349]
          object: Identifier[343,344] name="l"
          property: Identifier[345,349] name="join"
```

## prints {"mode":"beautify"}: code

```
var l = [];
function t(v) {
  l.push(v);
  return v;
}
function f(a, b) {
  if (t(a)) {
    if (t(b)) l.push("c"); else l.push("d");
  } else l.push("d");
  if (t(a)) l.push("c"); else if (t(b)) l.push("c"); else l.push("d");
  if (t(a)) {
    if (t(b)) l.push("c"); else l.push("d");
  } else l.push("e");
  var x;
  if (t(a)) {
    if (x = t(b)) l.push("c"); else l.push("d");
  } else l.push("d");
}
f(1, 0);
f(0, 1);
console.log(l.join());
```

## prints {"mode":"minify"}: code

```
var l=[];function t(v){l.push(v);return v}function f(a,b){if(t(a)){if(t(b))l.push("c");else l.push("d")}else l.push("d");if(t(a))l.push("c");else if(t(b))l.push("c");else l.push("d");if(t(a)){if(t(b))l.push("c");else l.push("d")}else l.push("e");var x;if(t(a)){if(x=t(b))l.push("c");else l.push("d")}else l.push("d")}f(1,0);f(0,1);console.log(l.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var l=[];function t(v){return l.push(v),v}function f(a,b){t(a)&&t(b)?l.push("c"):l.push("d"),t(a)||t(b)?l.push("c"):l.push("d"),t(a)?t(b)?l.push("c"):l.push("d"):l.push("e"),t(a)&&t(b)?l.push("c"):l.push("d")}f(1,0),f(0,1),console.log(l.join());
```

## prints {"mode":"copy"}: code

```
var l=[];function t(v){l.push(v);return v}function f(a,b){if(t(a)){if(t(b))l.push("c");else l.push("d")}else l.push("d");if(t(a))l.push("c");else if(t(b))l.push("c");else l.push("d");if(t(a)){if(t(b))l.push("c");else l.push("d")}else l.push("e");var x;if(t(a)){if(x=t(b))l.push("c");else l.push("d")}else l.push("d")}f(1,0);f(0,1);console.log(l.join())
```
