## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] [[12,13] ][13,14] ;[14,15] const[16,21] name[22,26] =[27,28] ([29,30] name[30,35] )[35,36] =>[37,39] ([40,41] name[41,44] .[44,45] name[45,49] ([49,50] name[50,55] )[55,56] ,[56,57] name[58,63] )[63,64] ;[64,65] function[66,74] name[75,78] ([78,79] name[79,80] ,[80,81] name[82,83] )[83,84] {[85,86] name[88,92] ([92,93] string[93,98|94,97]="one" )[98,99] ;[99,100] name[102,106] ([106,107] string[107,112|108,111]="two" )[112,113] ;[113,114] name[116,120] ([120,121] string[121,128|122,127]="three" )[128,129] ;[129,130] if[132,134] ([135,136] name[136,137] )[137,138] {[139,140] for[143,146] ([147,148] const[148,153] name[154,155] name[156,158] [[159,160] name[160,161] ,[161,162] name[163,164] ][164,165] )[165,166] name[167,171] ([171,172] name[172,173] )[173,174] ;[174,175] }[177,178] name[180,183] name[184,185] ;[185,186] name[188,189] =[190,191] name[192,196] ([196,197] name[197,198] )[198,199] ;[199,200] if[202,204] ([205,206] name[206,207] ==/!=/===/!==[208,211] num[212,213] )[213,214] {[215,216] var[219,222] name[223,224] =[225,226] name[227,231] ([231,232] string[232,235|233,234]="c" )[235,236] ;[236,237] name[240,244] ([244,245] [[245,246] name[246,247] ,[247,248] name[249,250] ][250,251] .[251,252] name[252,256] ([256,257] )[257,258] )[258,259] ;[259,260] }[262,263] name[265,266] =[267,268] name[269,273] ([273,274] name[274,275] +/-[276,277] num[278,279] )[279,280] ;[280,281] if[283,285] ([286,287] name[287,288] ==/!=/===/!==[289,292] num[293,294] )[294,295] for[296,299] ([300,301] const[301,306] name[307,308] name[309,311] [[312,313] name[313,314] ,[314,315] name[316,317] ][317,318] )[318,319] name[320,324] ([324,325] name[325,326] )[326,327] ;[327,328] comment[330,341|332,339|330,332]/* name[343,347] ([347,348] string[348,354|349,353]="four" )[354,355] ;[355,356] if[358,360] ([361,362] name[362,363] )[363,364] for[365,368] ([369,370] const[370,375] name[376,377] name[378,380] [[381,382] name[382,383] ][383,384] )[384,385] name[386,390] ([390,391] name[391,392] )[392,393] ;[393,394] return[396,402] [[403,404] name[404,405] ,[405,406] name[407,408] ,[408,409] name[410,411] ][411,412] .[412,413] name[413,417] ([417,418] )[418,419] ;[419,420] }[421,422] name[423,427] ([427,428] name[428,431] ([431,432] num[432,433] ,[433,434] num[435,436] )[436,437] )[437,438] ;[438,439] name[440,444] ([444,445] name[445,448] ([448,449] num[449,450] ,[450,451] num[452,453] )[453,454] )[454,455] ;[455,456] name[457,464] .[464,465] name[465,468] ([468,469] name[469,472] .[472,473] name[473,477] ([477,478] )[478,479] )[479,480] ;[480,481] end=482
```

## parses: tree

```
Program[0,482] sourceType="module"
  body[0]: VariableDeclaration[0,15] kind="const"
    declarations: VariableDeclarator[6,14]
      id: Identifier[6,9] name="log"
      init: ArrayExpression[12,14]
  body[1]: VariableDeclaration[16,65] kind="const"
    declarations: VariableDeclarator[22,64]
      id: Identifier[22,26] name="note"
      init: ArrowFunctionExpression[29,64] expression
        params: Identifier[30,35] name="value"
        body: SequenceExpression[41,63]
          expressions[0]: CallExpression[41,56]
            callee: MemberExpression[41,49]
              object: Identifier[41,44] name="log"
              property: Identifier[45,49] name="push"
            arguments: Identifier[50,55] name="value"
          expressions[1]: Identifier[58,63] name="value"
  body[2]: FunctionDeclaration[66,422]
    id: Identifier[75,78] name="run"
    params[0]: Identifier[79,80] name="a"
    params[1]: Identifier[82,83] name="b"
    body: BlockStatement[85,422]
      body[0]: ExpressionStatement[88,100]
        expression: CallExpression[88,99]
          callee: Identifier[88,92] name="note"
          arguments: Literal[93,98] value="one" raw="\"one\""
      body[1]: ExpressionStatement[102,114]
        expression: CallExpression[102,113]
          callee: Identifier[102,106] name="note"
          arguments: Literal[107,112] value="two" raw="\"two\""
      body[2]: ExpressionStatement[116,130]
        expression: CallExpression[116,129]
          callee: Identifier[116,120] name="note"
          arguments: Literal[121,128] value="three" raw="\"three\""
      body[3]: IfStatement[132,178]
        test: Identifier[136,137] name="a"
        consequent: BlockStatement[139,178]
          body: ForOfStatement[143,175]
            left: VariableDeclaration[148,155] kind="const"
              declarations: VariableDeclarator[154,155]
                id: Identifier[154,155] name="x"
            right: ArrayExpression[159,165]
              elements[0]: Identifier[160,161] name="a"
              elements[1]: Identifier[163,164] name="b"
            body: ExpressionStatement[167,175]
              expression: CallExpression[167,174]
                callee: Identifier[167,171] name="note"
                arguments: Identifier[172,173] name="x"
      body[4]: VariableDeclaration[180,186] kind="let"
        declarations: VariableDeclarator[184,185]
          id: Identifier[184,185] name="t"
      body[5]: ExpressionStatement[188,200]
        expression: AssignmentExpression[188,199] operator="="
          left: Identifier[188,189] name="t"
          right: CallExpression[192,199]
            callee: Identifier[192,196] name="note"
            arguments: Identifier[197,198] name="b"
      body[6]: IfStatement[202,263]
        test: BinaryExpression[206,213] operator="==="
          left: Identifier[206,207] name="a"
          right: Literal[212,213] value=1 raw="1"
        consequent: BlockStatement[215,263]
          body[0]: VariableDeclaration[219,237] kind="var"
            declarations: VariableDeclarator[223,236]
              id: Identifier[223,224] name="c"
              init: CallExpression[227,236]
                callee: Identifier[227,231] name="note"
                arguments: Literal[232,235] value="c" raw="\"c\""
          body[1]: ExpressionStatement[240,260]
            expression: CallExpression[240,259]
              callee: Identifier[240,244] name="note"
              arguments: CallExpression[245,258]
                callee: MemberExpression[245,256]
                  object: ArrayExpression[245,251]
                    elements[0]: Identifier[246,247] name="c"
                    elements[1]: Identifier[249,250] name="t"
                  property: Identifier[252,256] name="join"
      body[7]: ExpressionStatement[265,281]
        expression: AssignmentExpression[265,280] operator="="
          left: Identifier[265,266] name="b"
          right: CallExpression[269,280]
            callee: Identifier[269,273] name="note"
            arguments: BinaryExpression[274,279] operator="+"
              left: Identifier[274,275] name="a"
              right: Literal[278,279] value=1 raw="1"
      body[8]: IfStatement[283,328]
        test: BinaryExpression[287,294] operator="==="
          left: Identifier[287,288] name="b"
          right: Literal[293,294] value=2 raw="2"
        consequent: ForOfStatement[296,328]
          left: VariableDeclaration[301,308] kind="const"
            declarations: VariableDeclarator[307,308]
              id: Identifier[307,308] name="x"
          right: ArrayExpression[312,318]
            elements[0]: Identifier[313,314] name="t"
            elements[1]: Identifier[316,317] name="t"
          body: ExpressionStatement[320,328]
            expression: CallExpression[320,327]
              callee: Identifier[320,324] name="note"
              arguments: Identifier[325,326] name="x"
      body[9]: ExpressionStatement[343,356]
        expression: CallExpression[343,355]
          callee: Identifier[343,347] name="note"
          arguments: Literal[348,354] value="four" raw="\"four\""
      body[10]: IfStatement[358,394]
        test: Identifier[362,363] name="a"
        consequent: ForOfStatement[365,394]
          left: VariableDeclaration[370,377] kind="const"
            declarations: VariableDeclarator[376,377]
              id: Identifier[376,377] name="x"
          right: ArrayExpression[381,384]
            elements: Identifier[382,383] name="t"
          body: ExpressionStatement[386,394]
            expression: CallExpression[386,393]
              callee: Identifier[386,390] name="note"
              arguments: Identifier[391,392] name="x"
      body[11]: ReturnStatement[396,420]
        argument: CallExpression[403,419]
          callee: MemberExpression[403,417]
            object: ArrayExpression[403,412]
              elements[0]: Identifier[404,405] name="t"
              elements[1]: Identifier[407,408] name="t"
              elements[2]: Identifier[410,411] name="b"
            property: Identifier[413,417] name="join"
  body[3]: ExpressionStatement[423,439]
    expression: CallExpression[423,438]
      callee: Identifier[423,427] name="note"
      arguments: CallExpression[428,437]
        callee: Identifier[428,431] name="run"
        arguments[0]: Literal[432,433] value=0 raw="0"
        arguments[1]: Literal[435,436] value=1 raw="1"
  body[4]: ExpressionStatement[440,456]
    expression: CallExpression[440,455]
      callee: Identifier[440,444] name="note"
      arguments: CallExpression[445,454]
        callee: Identifier[445,448] name="run"
        arguments[0]: Literal[449,450] value=1 raw="1"
        arguments[1]: Literal[452,453] value=2 raw="2"
  body[5]: ExpressionStatement[457,481]
    expression: CallExpression[457,480]
      callee: MemberExpression[457,468]
        object: Identifier[457,464] name="console"
        property: Identifier[465,468] name="log"
      arguments: CallExpression[469,479]
        callee: MemberExpression[469,477]
          object: Identifier[469,472] name="log"
          property: Identifier[473,477] name="join"
```

## prints {"mode":"beautify"}: code

```
const log = [];
const note = (value) => (log.push(value), value);
function run(a, b) {
  note("one");
  note("two");
  note("three");
  if (a) {
    for (const x of [a, b]) note(x);
  }
  let t;
  t = note(b);
  if (a === 1) {
    var c = note("c");
    note([c, t].join());
  }
  b = note(a + 1);
  if (b === 2) for (const x of [t, t]) note(x);
  note("four");
  if (a) for (const x of [t]) note(x);
  return [t, t, b].join();
}
note(run(0, 1));
note(run(1, 2));
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
const log=[];const note=value=>(log.push(value),value);function run(a,b){note("one");note("two");note("three");if(a){for(const x of[a,b])note(x)}let t;t=note(b);if(a===1){var c=note("c");note([c,t].join())}b=note(a+1);if(b===2)for(const x of[t,t])note(x);note("four");if(a)for(const x of[t])note(x);return[t,t,b].join()}note(run(0,1));note(run(1,2));console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
const log=[],note=n=>(log.push(n),n);function run(n,t){if(note("one"),note("two"),note("three"),n)for(let o of[n,t])note(o);let o=note(t);if(n===1){var e=note("c");note([e,o].join())}t=note(n+1);if(t===2)for(let n of[o,o])note(n);
/*! kept */
note("four");if(n)for(let n of[o])note(n);return[o,o,t].join()}note(run(0,1)),note(run(1,2)),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
const log = [];
const note = (value) => (log.push(value), value);
function run(a, b) {
	note("one");
	note("two");
	note("three");
	if (a) {
		for (const x of [a, b]) note(x);
	}
	let t;
	t = note(b);
	if (a === 1) {
		var c = note("c");
		note([c, t].join());
	}
	b = note(a + 1);
	if (b === 2) for (const x of [t, t]) note(x);
	/*! kept */
	note("four");
	if (a) for (const x of [t]) note(x);
	return [t, t, b].join();
}
note(run(0, 1));
note(run(1, 2));
console.log(log.join());

```
