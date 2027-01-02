## tokenizes: tokens

```
const[0,5] name[6,10] =[11,12] name[13,17] =>[18,20] {[21,22] name[24,31] .[31,32] name[32,35] ([35,36] string[36,42|37,41]="list" ,[42,43] name[44,48] )[48,49] ;[49,50] return[52,58] [[59,60] name[60,64] ][64,65] ;[65,66] }[67,68] ;[68,69] const[70,75] name[76,79] =[80,81] name[82,86] =>[87,89] {[90,91] name[93,100] .[100,101] name[101,104] ([104,105] string[105,110|106,109]="run" ,[110,111] name[112,116] )[116,117] ;[117,118] return[120,126] num[127,128] ;[128,129] }[130,131] ;[131,132] const[133,138] name[139,147] =[148,149] {[150,151] *[153,154] [[154,155] name[155,161] .[161,162] name[162,170] ][170,171] ([171,172] )[172,173] {[174,175] name[178,185] .[185,186] name[186,189] ([189,190] string[190,200|191,199]="iterated" )[200,201] ;[201,202] name[205,210] num[211,212] ;[212,213] }[215,216] }[217,218] ;[218,219] const[220,225] name[226,230] =[231,232] ([233,234] ...[234,237] name[237,243] )[243,244] =>[245,247] name[248,254] .[254,255] name[255,261] ;[261,262] [[264,265] ...[265,268] name[268,276] ,[276,277] [[278,279] ...[279,282] name[282,286] ([286,287] string[287,290|288,289]="a" )[290,291] ,[291,292] ,[293,294] name[295,298] ([298,299] string[299,302|300,301]="b" )[302,303] ][303,304] ][304,305] ;[305,306] [[307,308] ...[308,311] name[311,319] ,[319,320] +/-[321,322] name[322,325] ([325,326] string[326,329|327,328]="c" )[329,330] ,[330,331] !/~[332,333] name[333,336] ([336,337] string[337,340|338,339]="d" )[340,341] ,[341,342] typeof[343,349] name[350,353] ([353,354] string[354,357|355,356]="e" )[357,358] ][358,359] ;[359,360] [[361,362] ...[362,365] name[365,373] ,[373,374] name[375,378] ([378,379] string[379,382|380,381]="f" )[382,383] ?[384,385] name[386,389] ([389,390] string[390,393|391,392]="g" )[393,394] :[395,396] num[397,398] ,[398,399] ([400,401] name[401,404] ([404,405] string[405,408|406,407]="h" )[408,409] ,[409,410] name[411,414] ([414,415] string[415,418|416,417]="i" )[418,419] )[419,420] ][420,421] ;[421,422] [[423,424] ...[424,427] name[427,435] ,[435,436] num[437,438] ,[438,439] name[440,443] ,[443,444] {[445,446] name[447,450] :[450,451] num[452,453] }[454,455] ,[455,456] [[457,458] ,[458,459] ][459,460] ][460,461] ;[461,462] comment[463,476|465,474|463,465]/* name[477,481] ([481,482] ...[482,485] name[485,489] ([489,490] string[490,493|491,492]="j" )[493,494] ,[494,495] comment[496,509|498,507|496,498]/* name[510,514] ([514,515] ...[515,518] name[518,522] ([522,523] string[523,526|524,525]="k" )[526,527] ,[527,528] name[529,532] ([532,533] string[533,536|534,535]="l" )[536,537] )[537,538] )[538,539] ;[539,540] const[541,546] name[547,551] =[552,553] [[554,555] ...[555,558] name[558,566] ,[566,567] +/-[568,569] name[569,572] ([572,573] string[573,576|574,575]="m" )[576,577] ][577,578] ;[578,579] name[580,587] .[587,588] name[588,591] ([591,592] name[592,596] .[596,597] name[597,603] )[603,604] ;[604,605] end=606
```

## parses: tree

```
Program[0,606] sourceType="module"
  body[0]: VariableDeclaration[0,69] kind="const"
    declarations: VariableDeclarator[6,68]
      id: Identifier[6,10] name="list"
      init: ArrowFunctionExpression[13,68]
        params: Identifier[13,17] name="name"
        body: BlockStatement[21,68]
          body[0]: ExpressionStatement[24,50]
            expression: CallExpression[24,49]
              callee: MemberExpression[24,35]
                object: Identifier[24,31] name="console"
                property: Identifier[32,35] name="log"
              arguments[0]: Literal[36,42] value="list" raw="\"list\""
              arguments[1]: Identifier[44,48] name="name"
          body[1]: ReturnStatement[52,66]
            argument: ArrayExpression[59,65]
              elements: Identifier[60,64] name="name"
  body[1]: VariableDeclaration[70,132] kind="const"
    declarations: VariableDeclarator[76,131]
      id: Identifier[76,79] name="run"
      init: ArrowFunctionExpression[82,131]
        params: Identifier[82,86] name="name"
        body: BlockStatement[90,131]
          body[0]: ExpressionStatement[93,118]
            expression: CallExpression[93,117]
              callee: MemberExpression[93,104]
                object: Identifier[93,100] name="console"
                property: Identifier[101,104] name="log"
              arguments[0]: Literal[105,110] value="run" raw="\"run\""
              arguments[1]: Identifier[112,116] name="name"
          body[1]: ReturnStatement[120,129]
            argument: Literal[127,128] value=1 raw="1"
  body[2]: VariableDeclaration[133,219] kind="const"
    declarations: VariableDeclarator[139,218]
      id: Identifier[139,147] name="iterable"
      init: ObjectExpression[150,218]
        properties: Property[153,216] computed method kind="init"
          key: MemberExpression[155,170]
            object: Identifier[155,161] name="Symbol"
            property: Identifier[162,170] name="iterator"
          value: FunctionExpression[171,216] generator
            body: BlockStatement[174,216]
              body[0]: ExpressionStatement[178,202]
                expression: CallExpression[178,201]
                  callee: MemberExpression[178,189]
                    object: Identifier[178,185] name="console"
                    property: Identifier[186,189] name="log"
                  arguments: Literal[190,200] value="iterated" raw="\"iterated\""
              body[1]: ExpressionStatement[205,213]
                expression: YieldExpression[205,212]
                  argument: Literal[211,212] value=1 raw="1"
  body[3]: VariableDeclaration[220,262] kind="const"
    declarations: VariableDeclarator[226,261]
      id: Identifier[226,230] name="pure"
      init: ArrowFunctionExpression[233,261] expression
        params: RestElement[234,243]
          argument: Identifier[237,243] name="values"
        body: MemberExpression[248,261]
          object: Identifier[248,254] name="values"
          property: Identifier[255,261] name="length"
  body[4]: ExpressionStatement[264,306]
    expression: ArrayExpression[264,305]
      elements[0]: SpreadElement[265,276]
        argument: Identifier[268,276] name="iterable"
      elements[1]: ArrayExpression[278,304]
        elements[0]: SpreadElement[279,291]
          argument: CallExpression[282,291]
            callee: Identifier[282,286] name="list"
            arguments: Literal[287,290] value="a" raw="\"a\""
        elements[1]: null
        elements[2]: CallExpression[295,303]
          callee: Identifier[295,298] name="run"
          arguments: Literal[299,302] value="b" raw="\"b\""
  body[5]: ExpressionStatement[307,360]
    expression: ArrayExpression[307,359]
      elements[0]: SpreadElement[308,319]
        argument: Identifier[311,319] name="iterable"
      elements[1]: UnaryExpression[321,330] prefix operator="-"
        argument: CallExpression[322,330]
          callee: Identifier[322,325] name="run"
          arguments: Literal[326,329] value="c" raw="\"c\""
      elements[2]: UnaryExpression[332,341] prefix operator="!"
        argument: CallExpression[333,341]
          callee: Identifier[333,336] name="run"
          arguments: Literal[337,340] value="d" raw="\"d\""
      elements[3]: UnaryExpression[343,358] prefix operator="typeof"
        argument: CallExpression[350,358]
          callee: Identifier[350,353] name="run"
          arguments: Literal[354,357] value="e" raw="\"e\""
  body[6]: ExpressionStatement[361,422]
    expression: ArrayExpression[361,421]
      elements[0]: SpreadElement[362,373]
        argument: Identifier[365,373] name="iterable"
      elements[1]: ConditionalExpression[375,398]
        test: CallExpression[375,383]
          callee: Identifier[375,378] name="run"
          arguments: Literal[379,382] value="f" raw="\"f\""
        consequent: CallExpression[386,394]
          callee: Identifier[386,389] name="run"
          arguments: Literal[390,393] value="g" raw="\"g\""
        alternate: Literal[397,398] value=0 raw="0"
      elements[2]: SequenceExpression[401,419]
        expressions[0]: CallExpression[401,409]
          callee: Identifier[401,404] name="run"
          arguments: Literal[405,408] value="h" raw="\"h\""
        expressions[1]: CallExpression[411,419]
          callee: Identifier[411,414] name="run"
          arguments: Literal[415,418] value="i" raw="\"i\""
  body[7]: ExpressionStatement[423,462]
    expression: ArrayExpression[423,461]
      elements[0]: SpreadElement[424,435]
        argument: Identifier[427,435] name="iterable"
      elements[1]: Literal[437,438] value=1 raw="1"
      elements[2]: Identifier[440,443] name="run"
      elements[3]: ObjectExpression[445,455]
        properties: Property[447,453] kind="init"
          key: Identifier[447,450] name="key"
          value: Literal[452,453] value=1 raw="1"
      elements[4]: ArrayExpression[457,460]
        elements: null
  body[8]: ExpressionStatement[477,540]
    expression: CallExpression[477,539]
      callee: Identifier[477,481] name="pure"
      arguments[0]: SpreadElement[482,494]
        argument: CallExpression[485,494]
          callee: Identifier[485,489] name="list"
          arguments: Literal[490,493] value="j" raw="\"j\""
      arguments[1]: CallExpression[510,538]
        callee: Identifier[510,514] name="pure"
        arguments[0]: SpreadElement[515,527]
          argument: CallExpression[518,527]
            callee: Identifier[518,522] name="list"
            arguments: Literal[523,526] value="k" raw="\"k\""
        arguments[1]: CallExpression[529,537]
          callee: Identifier[529,532] name="run"
          arguments: Literal[533,536] value="l" raw="\"l\""
  body[9]: VariableDeclaration[541,579] kind="const"
    declarations: VariableDeclarator[547,578]
      id: Identifier[547,551] name="kept"
      init: ArrayExpression[554,578]
        elements[0]: SpreadElement[555,566]
          argument: Identifier[558,566] name="iterable"
        elements[1]: UnaryExpression[568,577] prefix operator="-"
          argument: CallExpression[569,577]
            callee: Identifier[569,572] name="run"
            arguments: Literal[573,576] value="m" raw="\"m\""
  body[10]: ExpressionStatement[580,605]
    expression: CallExpression[580,604]
      callee: MemberExpression[580,591]
        object: Identifier[580,587] name="console"
        property: Identifier[588,591] name="log"
      arguments: MemberExpression[592,603]
        object: Identifier[592,596] name="kept"
        property: Identifier[597,603] name="length"
```

## prints {"mode":"beautify"}: code

```
const list = (name) => {
  console.log("list", name);
  return [name];
};
const run = (name) => {
  console.log("run", name);
  return 1;
};
const iterable = {
  *[Symbol.iterator]() {
    console.log("iterated");
    yield 1;
  },
};
const pure = (...values) => values.length;

[...iterable, [...list("a"), , run("b")]];
[...iterable, -run("c"), !run("d"), typeof run("e")];
[...iterable, run("f") ? run("g") : 0, (run("h"), run("i"))];
[...iterable, 1, run, { key: 1 }, [,]];
pure(...list("j"), pure(...list("k"), run("l")));
const kept = [...iterable, -run("m")];
console.log(kept.length);
```

## prints {"mode":"minify"}: code

```
const list=name=>{console.log("list",name);return[name]};const run=name=>{console.log("run",name);return 1};const iterable={*[Symbol.iterator](){console.log("iterated");yield 1}};const pure=(...values)=>values.length;[...iterable,[...list("a"),,run("b")]];[...iterable,-run("c"),!run("d"),typeof run("e")];[...iterable,run("f")?run("g"):0,(run("h"),run("i"))];[...iterable,1,run,{key:1},[,]];pure(...list("j"),pure(...list("k"),run("l")));const kept=[...iterable,-run("m")];console.log(kept.length);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
const list=name=>(console.log("list",name),[name]),run=name=>(console.log("run",name),1),iterable={*[Symbol.iterator](){console.log("iterated"),yield 1}},pure=(...values)=>values.length;[...iterable,...list("a"),run("b")],[...iterable,-run("c"),run("d"),run("e")],[...iterable,run("f")&&run("g"),run("h"),run("i")],[...iterable],[...list("j"),...list("k"),run("l")];const kept=[...iterable,-run("m")];console.log(kept.length);
```

## prints {"mode":"minify","ecma":2022,"compress":{"passes":2},"mangle":true}: code

```
const list=e=>(console.log(`list`,e),[e]),run=e=>(console.log(`run`,e),1),iterable={*[Symbol.iterator](){console.log(`iterated`),yield 1}},pure=(...e)=>e.length;[...iterable,...list(`a`),run(`b`)],[...iterable,-run(`c`),run(`d`),run(`e`)],[...iterable,run(`f`)&&run(`g`),run(`h`),run(`i`)],[...iterable],[...list(`j`),...list(`k`),run(`l`)];const kept=[...iterable,-run(`m`)];console.log(kept.length);
```

## prints {"mode":"copy"}: code

```
const list = name => {
	console.log("list", name);
	return [name];
};
const run = name => {
	console.log("run", name);
	return 1;
};
const iterable = {
	*[Symbol.iterator]() {
		console.log("iterated");
		yield 1;
	}
};
const pure = (...values) => values.length;

[...iterable, [...list("a"), , run("b")]];
[...iterable, -run("c"), !run("d"), typeof run("e")];
[...iterable, run("f") ? run("g") : 0, (run("h"), run("i"))];
[...iterable, 1, run, { key: 1 }, [,]];
/*#__PURE__*/ pure(...list("j"), /*#__PURE__*/ pure(...list("k"), run("l")));
const kept = [...iterable, -run("m")];
console.log(kept.length);

```
