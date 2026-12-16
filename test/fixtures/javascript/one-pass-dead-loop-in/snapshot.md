## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] {[8,9] name[10,11] :[11,12] num[13,14] }[15,16] ;[16,17] for[18,21] ([22,23] var[23,26] name[27,28] =[29,30] ([31,32] name[32,33] =>[34,36] string[37,40|38,39]="k" in[41,43] name[44,45] )[45,46] ;[46,47] num[48,49] ;[49,50] )[51,52] name[53,60] .[60,61] name[61,64] ([64,65] string[65,72|66,71]="never" )[72,73] ;[73,74] name[75,82] .[82,83] name[83,86] ([86,87] name[87,88] ([88,89] name[89,90] )[90,91] )[91,92] ;[92,93] for[94,97] ([98,99] var[99,102] name[103,104] =[105,106] ([107,108] string[108,111|109,110]="k" in[112,114] name[115,116] )[116,117] ,[117,118] name[119,120] =[121,122] ([123,124] string[124,127|125,126]="q" in[128,130] name[131,132] )[132,133] ;[133,134] num[135,136] ;[136,137] )[138,139] name[140,141] =[142,143] num[144,145] ;[145,146] name[147,154] .[154,155] name[155,158] ([158,159] name[159,160] ,[160,161] name[162,163] )[163,164] ;[164,165] function[166,174] name[175,176] ([176,177] name[177,178] )[178,179] {[180,181] for[183,186] ([187,188] name[188,189] =[190,191] ([192,193] string[193,196|194,195]="k" in[197,199] name[200,201] )[201,202] ;[202,203] false[204,209] ;[209,210] )[211,212] ;[212,213] return[215,221] name[222,223] ;[223,224] }[225,226] var[227,230] name[231,232] ;[232,233] name[234,241] .[241,242] name[242,245] ([245,246] name[246,247] ([247,248] name[248,249] )[249,250] )[250,251] ;[251,252] name[253,258] :[258,259] for[260,263] ([264,265] var[265,268] name[269,270] =[271,272] ([273,274] string[274,277|275,276]="k" in[278,280] name[281,282] )[282,283] ;[283,284] num[285,286] ;[286,287] )[288,289] break[290,295] name[296,301] ;[301,302] name[303,310] .[310,311] name[311,314] ([314,315] name[315,316] )[316,317] ;[317,318] try[319,322] {[323,324] for[326,329] ([330,331] var[331,334] name[335,336] =[337,338] ([339,340] string[340,343|341,342]="k" in[344,346] null[347,351] )[351,352] ;[352,353] num[354,355] ;[355,356] )[357,358] ;[358,359] }[360,361] catch[362,367] ([368,369] name[369,370] )[370,371] {[372,373] name[375,382] .[382,383] name[383,386] ([386,387] name[387,388] .[388,389] name[389,393] )[393,394] ;[394,395] }[396,397] for[398,401] ([402,403] var[403,406] name[407,413] =[414,415] ([416,417] string[417,420|418,419]="k" in[421,423] name[424,425] )[425,426] ,[426,427] name[428,438] =[439,440] num[441,442] ;[442,443] num[444,445] ;[445,446] )[447,448] ;[448,449] name[450,457] .[457,458] name[458,461] ([461,462] string[462,467|463,466]="end" )[467,468] ;[468,469] end=470
```

## parses: tree

```
Program[0,470] sourceType="module"
  body[0]: VariableDeclaration[0,17] kind="var"
    declarations: VariableDeclarator[4,16]
      id: Identifier[4,5] name="o"
      init: ObjectExpression[8,16]
        properties: Property[10,14] kind="init"
          key: Identifier[10,11] name="k"
          value: Literal[13,14] value=1 raw="1"
  body[1]: ForStatement[18,74]
    init: VariableDeclaration[23,46] kind="var"
      declarations: VariableDeclarator[27,46]
        id: Identifier[27,28] name="x"
        init: ArrowFunctionExpression[32,45] expression
          params: Identifier[32,33] name="a"
          body: BinaryExpression[37,45] operator="in"
            left: Literal[37,40] value="k" raw="\"k\""
            right: Identifier[44,45] name="a"
    test: Literal[48,49] value=0 raw="0"
    body: ExpressionStatement[53,74]
      expression: CallExpression[53,73]
        callee: MemberExpression[53,64]
          object: Identifier[53,60] name="console"
          property: Identifier[61,64] name="log"
        arguments: Literal[65,72] value="never" raw="\"never\""
  body[2]: ExpressionStatement[75,93]
    expression: CallExpression[75,92]
      callee: MemberExpression[75,86]
        object: Identifier[75,82] name="console"
        property: Identifier[83,86] name="log"
      arguments: CallExpression[87,91]
        callee: Identifier[87,88] name="x"
        arguments: Identifier[89,90] name="o"
  body[3]: ForStatement[94,146]
    init: VariableDeclaration[99,133] kind="var"
      declarations[0]: VariableDeclarator[103,117]
        id: Identifier[103,104] name="y"
        init: BinaryExpression[108,116] operator="in"
          left: Literal[108,111] value="k" raw="\"k\""
          right: Identifier[115,116] name="o"
      declarations[1]: VariableDeclarator[119,133]
        id: Identifier[119,120] name="z"
        init: BinaryExpression[124,132] operator="in"
          left: Literal[124,127] value="q" raw="\"q\""
          right: Identifier[131,132] name="o"
    test: Literal[135,136] value=0 raw="0"
    body: ExpressionStatement[140,146]
      expression: AssignmentExpression[140,145] operator="="
        left: Identifier[140,141] name="y"
        right: Literal[144,145] value=1 raw="1"
  body[4]: ExpressionStatement[147,165]
    expression: CallExpression[147,164]
      callee: MemberExpression[147,158]
        object: Identifier[147,154] name="console"
        property: Identifier[155,158] name="log"
      arguments[0]: Identifier[159,160] name="y"
      arguments[1]: Identifier[162,163] name="z"
  body[5]: FunctionDeclaration[166,226]
    id: Identifier[175,176] name="f"
    params: Identifier[177,178] name="p"
    body: BlockStatement[180,226]
      body[0]: ForStatement[183,213]
        init: AssignmentExpression[188,202] operator="="
          left: Identifier[188,189] name="w"
          right: BinaryExpression[193,201] operator="in"
            left: Literal[193,196] value="k" raw="\"k\""
            right: Identifier[200,201] name="p"
        test: Literal[204,209] value=false raw="false"
        body: EmptyStatement[212,213]
      body[1]: ReturnStatement[215,224]
        argument: Identifier[222,223] name="w"
  body[6]: VariableDeclaration[227,233] kind="var"
    declarations: VariableDeclarator[231,232]
      id: Identifier[231,232] name="w"
  body[7]: ExpressionStatement[234,252]
    expression: CallExpression[234,251]
      callee: MemberExpression[234,245]
        object: Identifier[234,241] name="console"
        property: Identifier[242,245] name="log"
      arguments: CallExpression[246,250]
        callee: Identifier[246,247] name="f"
        arguments: Identifier[248,249] name="o"
  body[8]: LabeledStatement[253,302]
    label: Identifier[253,258] name="label"
    body: ForStatement[260,302]
      init: VariableDeclaration[265,283] kind="var"
        declarations: VariableDeclarator[269,283]
          id: Identifier[269,270] name="v"
          init: BinaryExpression[274,282] operator="in"
            left: Literal[274,277] value="k" raw="\"k\""
            right: Identifier[281,282] name="o"
      test: Literal[285,286] value=0 raw="0"
      body: BreakStatement[290,302]
        label: Identifier[296,301] name="label"
  body[9]: ExpressionStatement[303,318]
    expression: CallExpression[303,317]
      callee: MemberExpression[303,314]
        object: Identifier[303,310] name="console"
        property: Identifier[311,314] name="log"
      arguments: Identifier[315,316] name="v"
  body[10]: TryStatement[319,397]
    block: BlockStatement[323,361]
      body: ForStatement[326,359]
        init: VariableDeclaration[331,352] kind="var"
          declarations: VariableDeclarator[335,352]
            id: Identifier[335,336] name="t"
            init: BinaryExpression[340,351] operator="in"
              left: Literal[340,343] value="k" raw="\"k\""
              right: Literal[347,351] raw="null"
        test: Literal[354,355] value=0 raw="0"
        body: EmptyStatement[358,359]
    handler: CatchClause[362,397]
      param: Identifier[369,370] name="e"
      body: BlockStatement[372,397]
        body: ExpressionStatement[375,395]
          expression: CallExpression[375,394]
            callee: MemberExpression[375,386]
              object: Identifier[375,382] name="console"
              property: Identifier[383,386] name="log"
            arguments: MemberExpression[387,393]
              object: Identifier[387,388] name="e"
              property: Identifier[389,393] name="name"
  body[11]: ForStatement[398,449]
    init: VariableDeclaration[403,442] kind="var"
      declarations[0]: VariableDeclarator[407,426]
        id: Identifier[407,413] name="unused"
        init: BinaryExpression[417,425] operator="in"
          left: Literal[417,420] value="k" raw="\"k\""
          right: Identifier[424,425] name="o"
      declarations[1]: VariableDeclarator[428,442]
        id: Identifier[428,438] name="alsoUnused"
        init: Literal[441,442] value=1 raw="1"
    test: Literal[444,445] value=0 raw="0"
    body: EmptyStatement[448,449]
  body[12]: ExpressionStatement[450,469]
    expression: CallExpression[450,468]
      callee: MemberExpression[450,461]
        object: Identifier[450,457] name="console"
        property: Identifier[458,461] name="log"
      arguments: Literal[462,467] value="end" raw="\"end\""
```

## prints {"mode":"beautify"}: code

```
var o = { k: 1 };
for (var x = ((a) => "k" in a); 0;) console.log("never");
console.log(x(o));
for (var y = ("k" in o), z = ("q" in o); 0;) y = 1;
console.log(y, z);
function f(p) {
  for ((w = "k" in p); false;) ;
  return w;
}
var w;
console.log(f(o));
label: for (var v = ("k" in o); 0;) break label;
console.log(v);
try {
  for (var t = ("k" in null); 0;) ;
} catch (e) {
  console.log(e.name);
}
for (var unused = ("k" in o), alsoUnused = 1; 0;) ;
console.log("end");
```

## prints {"mode":"minify"}: code

```
var o={k:1};for(var x=(a=>"k"in a);0;)console.log("never");console.log(x(o));for(var y=("k"in o),z=("q"in o);0;)y=1;console.log(y,z);function f(p){for((w="k"in p);false;);return w}var w;console.log(f(o));label:for(var v=("k"in o);0;)break label;console.log(v);try{for(var t=("k"in null);0;);}catch(e){console.log(e.name)}for(var unused=("k"in o),alsoUnused=1;0;);console.log("end");
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var o={k:1},w;var x=a=>"k"in a;console.log(x(o));var y="k"in o,z="q"in o;console.log(y,z),console.log(function(p){return w="k"in p,w}(o));var v="k"in o;console.log(v);try{"k"in null}catch(e){console.log(e.name)}"k"in o,console.log("end");
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var o={k:1},x=a=>"k"in a;console.log(x(o));var y="k"in o,z="q"in o;console.log(y,z);function f(p){return w="k"in p,w}var w;console.log(f(o));var v="k"in o;console.log(v);try{var t="k"in null}catch(e){console.log(e.name)}var unused="k"in o,alsoUnused=1;console.log("end");
```

## prints {"mode":"copy"}: code

```
var o = { k: 1 };
for (var x = (a => "k" in a); 0; ) console.log("never");
console.log(x(o));
for (var y = ("k" in o), z = ("q" in o); 0; ) y = 1;
console.log(y, z);
function f(p) {
	for (w = ("k" in p); false; );
	return w;
}
var w;
console.log(f(o));
label: for (var v = ("k" in o); 0; ) break label;
console.log(v);
try {
	for (var t = ("k" in null); 0; );
} catch (e) {
	console.log(e.name);
}
for (var unused = ("k" in o), alsoUnused = 1; 0; );
console.log("end");

```
