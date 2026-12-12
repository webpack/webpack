## tokenizes: tokens

```
comment[0,70|2,70|0,2]// function[71,79] name[80,85] ([85,86] )[86,87] {[88,89] name[91,94] name[95,96] ;[96,97] name[99,100] ?.[100,102] name[102,103] ?.[103,105] ([105,106] )[106,107] ;[107,108] return[110,116] num[117,118] ;[118,119] }[120,121] function[122,130] name[131,137] ([137,138] )[138,139] {[140,141] name[143,146] name[147,148] ;[148,149] return[151,157] name[158,159] .[159,160] name[160,163] ;[163,164] }[165,166] name[167,170] name[171,172] ;[172,173] {[174,175] name[177,180] name[181,182] ;[182,183] name[185,192] .[192,193] name[193,196] ([196,197] name[197,198] ,[198,199] name[200,201] )[201,202] ;[202,203] }[204,205] function[206,214] name[215,222] ([222,223] )[223,224] {[225,226] try[228,231] {[232,233] return[236,242] name[243,244] ([244,245] )[245,246] ;[246,247] }[249,250] catch[251,256] ([257,258] name[258,259] )[259,260] {[261,262] return[265,271] name[272,273] .[273,274] name[274,278] ;[278,279] }[281,282] name[284,287] name[288,289] ;[289,290] function[292,300] name[301,302] ([302,303] )[303,304] {[305,306] return[309,315] name[316,317] ?.[317,319] name[319,320] ;[320,321] }[323,324] }[325,326] function[327,335] name[336,342] ([342,343] )[343,344] {[345,346] try[348,351] {[352,353] return[356,362] name[363,364] ?.[364,366] name[366,367] ;[367,368] }[370,371] catch[372,377] ([378,379] name[379,380] )[380,381] {[382,383] return[386,392] name[393,394] .[394,395] name[395,399] ;[399,400] }[402,403] name[405,408] name[409,410] ;[410,411] }[412,413] function[414,422] name[423,429] ([429,430] name[430,431] )[431,432] {[433,434] try[436,439] {[440,441] switch[444,450] ([451,452] name[452,453] )[453,454] {[455,456] case[460,464] num[465,466] :[466,467] name[472,475] name[476,477] ;[477,478] case[482,486] num[487,488] :[488,489] return[494,500] name[501,502] ?.[502,504] name[504,505] ;[505,506] }[509,510] }[512,513] catch[514,519] ([520,521] name[521,522] )[522,523] {[524,525] return[528,534] name[535,536] .[536,537] name[537,541] ;[541,542] }[544,545] }[546,547] function[548,556] name[557,564] ([564,565] )[565,566] {[567,568] name[570,573] name[574,575] ;[575,576] name[578,579] =[580,581] {[582,583] name[584,585] :[585,586] num[587,588] }[589,590] ;[590,591] return[593,599] name[600,601] ?.[601,603] name[603,604] ;[604,605] }[606,607] function[608,616] name[617,626] ([626,627] )[627,628] {[629,630] name[632,635] name[636,637] ;[637,638] return[640,646] name[647,651] ([651,652] string[652,658|653,657]="v?.a" )[658,659] ;[659,660] }[661,662] try[663,666] {[667,668] name[670,676] ([676,677] )[677,678] ;[678,679] }[680,681] catch[682,687] ([688,689] name[689,690] )[690,691] {[692,693] name[695,702] .[702,703] name[703,706] ([706,707] name[707,708] .[708,709] name[709,713] )[713,714] ;[714,715] }[716,717] name[718,725] .[725,726] name[726,729] ([729,730] name[730,735] ([735,736] )[736,737] ,[737,738] name[739,746] ([746,747] )[747,748] ,[748,749] name[750,756] ([756,757] )[757,758] ,[758,759] name[760,766] ([766,767] num[767,768] )[768,769] ,[769,770] name[771,777] ([777,778] num[778,779] )[779,780] ,[780,781] name[782,789] ([789,790] )[790,791] ,[791,792] name[793,802] ([802,803] )[803,804] )[804,805] ;[805,806] end=807
```

## parses: tree

```
Program[0,807] sourceType="module"
  body[0]: FunctionDeclaration[71,121]
    id: Identifier[80,85] name="chain"
    body: BlockStatement[88,121]
      body[0]: VariableDeclaration[91,97] kind="let"
        declarations: VariableDeclarator[95,96]
          id: Identifier[95,96] name="x"
      body[1]: ExpressionStatement[99,108]
        expression: ChainExpression[99,107]
          expression: CallExpression[99,107] optional
            callee: MemberExpression[99,103] optional
              object: Identifier[99,100] name="x"
              property: Identifier[102,103] name="y"
      body[2]: ReturnStatement[110,119]
        argument: Literal[117,118] value=1 raw="1"
  body[1]: FunctionDeclaration[122,166]
    id: Identifier[131,137] name="member"
    body: BlockStatement[140,166]
      body[0]: VariableDeclaration[143,149] kind="let"
        declarations: VariableDeclarator[147,148]
          id: Identifier[147,148] name="n"
      body[1]: ReturnStatement[151,164]
        argument: MemberExpression[158,163]
          object: Identifier[158,159] name="n"
          property: Identifier[160,163] name="NaN"
  body[2]: VariableDeclaration[167,173] kind="let"
    declarations: VariableDeclarator[171,172]
      id: Identifier[171,172] name="u"
  body[3]: BlockStatement[174,205]
    body[0]: VariableDeclaration[177,183] kind="let"
      declarations: VariableDeclarator[181,182]
        id: Identifier[181,182] name="v"
    body[1]: ExpressionStatement[185,203]
      expression: CallExpression[185,202]
        callee: MemberExpression[185,196]
          object: Identifier[185,192] name="console"
          property: Identifier[193,196] name="log"
        arguments[0]: Identifier[197,198] name="u"
        arguments[1]: Identifier[200,201] name="v"
  body[4]: FunctionDeclaration[206,326]
    id: Identifier[215,222] name="hoisted"
    body: BlockStatement[225,326]
      body[0]: TryStatement[228,282]
        block: BlockStatement[232,250]
          body: ReturnStatement[236,247]
            argument: CallExpression[243,246]
              callee: Identifier[243,244] name="f"
        handler: CatchClause[251,282]
          param: Identifier[258,259] name="e"
          body: BlockStatement[261,282]
            body: ReturnStatement[265,279]
              argument: MemberExpression[272,278]
                object: Identifier[272,273] name="e"
                property: Identifier[274,278] name="name"
      body[1]: VariableDeclaration[284,290] kind="let"
        declarations: VariableDeclarator[288,289]
          id: Identifier[288,289] name="v"
      body[2]: FunctionDeclaration[292,324]
        id: Identifier[301,302] name="f"
        body: BlockStatement[305,324]
          body: ReturnStatement[309,321]
            argument: ChainExpression[316,320]
              expression: MemberExpression[316,320] optional
                object: Identifier[316,317] name="v"
                property: Identifier[319,320] name="a"
  body[5]: FunctionDeclaration[327,413]
    id: Identifier[336,342] name="before"
    body: BlockStatement[345,413]
      body[0]: TryStatement[348,403]
        block: BlockStatement[352,371]
          body: ReturnStatement[356,368]
            argument: ChainExpression[363,367]
              expression: MemberExpression[363,367] optional
                object: Identifier[363,364] name="v"
                property: Identifier[366,367] name="a"
        handler: CatchClause[372,403]
          param: Identifier[379,380] name="e"
          body: BlockStatement[382,403]
            body: ReturnStatement[386,400]
              argument: MemberExpression[393,399]
                object: Identifier[393,394] name="e"
                property: Identifier[395,399] name="name"
      body[1]: VariableDeclaration[405,411] kind="let"
        declarations: VariableDeclarator[409,410]
          id: Identifier[409,410] name="v"
  body[6]: FunctionDeclaration[414,547]
    id: Identifier[423,429] name="jumped"
    params: Identifier[430,431] name="c"
    body: BlockStatement[433,547]
      body: TryStatement[436,545]
        block: BlockStatement[440,513]
          body: SwitchStatement[444,510]
            discriminant: Identifier[452,453] name="c"
            cases[0]: SwitchCase[460,478]
              test: Literal[465,466] value=0 raw="0"
              consequent: VariableDeclaration[472,478] kind="let"
                declarations: VariableDeclarator[476,477]
                  id: Identifier[476,477] name="v"
            cases[1]: SwitchCase[482,506]
              test: Literal[487,488] value=1 raw="1"
              consequent: ReturnStatement[494,506]
                argument: ChainExpression[501,505]
                  expression: MemberExpression[501,505] optional
                    object: Identifier[501,502] name="v"
                    property: Identifier[504,505] name="a"
        handler: CatchClause[514,545]
          param: Identifier[521,522] name="e"
          body: BlockStatement[524,545]
            body: ReturnStatement[528,542]
              argument: MemberExpression[535,541]
                object: Identifier[535,536] name="e"
                property: Identifier[537,541] name="name"
  body[7]: FunctionDeclaration[548,607]
    id: Identifier[557,564] name="written"
    body: BlockStatement[567,607]
      body[0]: VariableDeclaration[570,576] kind="let"
        declarations: VariableDeclarator[574,575]
          id: Identifier[574,575] name="v"
      body[1]: ExpressionStatement[578,591]
        expression: AssignmentExpression[578,590] operator="="
          left: Identifier[578,579] name="v"
          right: ObjectExpression[582,590]
            properties: Property[584,588] kind="init"
              key: Identifier[584,585] name="a"
              value: Literal[587,588] value=1 raw="1"
      body[2]: ReturnStatement[593,605]
        argument: ChainExpression[600,604]
          expression: MemberExpression[600,604] optional
            object: Identifier[600,601] name="v"
            property: Identifier[603,604] name="a"
  body[8]: FunctionDeclaration[608,662]
    id: Identifier[617,626] name="evaluated"
    body: BlockStatement[629,662]
      body[0]: VariableDeclaration[632,638] kind="let"
        declarations: VariableDeclarator[636,637]
          id: Identifier[636,637] name="v"
      body[1]: ReturnStatement[640,660]
        argument: CallExpression[647,659]
          callee: Identifier[647,651] name="eval"
          arguments: Literal[652,658] value="v?.a" raw="\"v?.a\""
  body[9]: TryStatement[663,717]
    block: BlockStatement[667,681]
      body: ExpressionStatement[670,679]
        expression: CallExpression[670,678]
          callee: Identifier[670,676] name="member"
    handler: CatchClause[682,717]
      param: Identifier[689,690] name="e"
      body: BlockStatement[692,717]
        body: ExpressionStatement[695,715]
          expression: CallExpression[695,714]
            callee: MemberExpression[695,706]
              object: Identifier[695,702] name="console"
              property: Identifier[703,706] name="log"
            arguments: MemberExpression[707,713]
              object: Identifier[707,708] name="e"
              property: Identifier[709,713] name="name"
  body[10]: ExpressionStatement[718,806]
    expression: CallExpression[718,805]
      callee: MemberExpression[718,729]
        object: Identifier[718,725] name="console"
        property: Identifier[726,729] name="log"
      arguments[0]: CallExpression[730,737]
        callee: Identifier[730,735] name="chain"
      arguments[1]: CallExpression[739,748]
        callee: Identifier[739,746] name="hoisted"
      arguments[2]: CallExpression[750,758]
        callee: Identifier[750,756] name="before"
      arguments[3]: CallExpression[760,769]
        callee: Identifier[760,766] name="jumped"
        arguments: Literal[767,768] value=1 raw="1"
      arguments[4]: CallExpression[771,780]
        callee: Identifier[771,777] name="jumped"
        arguments: Literal[778,779] value=0 raw="0"
      arguments[5]: CallExpression[782,791]
        callee: Identifier[782,789] name="written"
      arguments[6]: CallExpression[793,804]
        callee: Identifier[793,802] name="evaluated"
```

## prints {"mode":"beautify"}: code

```
function chain() {
  let x;
  x?.y?.();
  return 1;
}
function member() {
  let n;
  return n.NaN;
}
let u;
{
  let v;
  console.log(u, v);
}
function hoisted() {
  try {
    return f();
  } catch (e) {
    return e.name;
  }
  let v;
  function f() {
    return v?.a;
  }
}
function before() {
  try {
    return v?.a;
  } catch (e) {
    return e.name;
  }
  let v;
}
function jumped(c) {
  try {
    switch (c) {
      case 0:
      let v;
      case 1:
      return v?.a;
    }
  } catch (e) {
    return e.name;
  }
}
function written() {
  let v;
  v = { a: 1 };
  return v?.a;
}
function evaluated() {
  let v;
  return eval("v?.a");
}
try {
  member();
} catch (e) {
  console.log(e.name);
}
console.log(
  chain(),
  hoisted(),
  before(),
  jumped(1),
  jumped(0),
  written(),
  evaluated()
);
```

## prints {"mode":"minify"}: code

```
function chain(){let x;x?.y?.();return 1}function member(){let n;return n.NaN}let u;{let v;console.log(u,v)}function hoisted(){try{return f()}catch(e){return e.name}let v;function f(){return v?.a}}function before(){try{return v?.a}catch(e){return e.name}let v}function jumped(c){try{switch(c){case 0:let v;case 1:return v?.a}}catch(e){return e.name}}function written(){let v;v={a:1};return v?.a}function evaluated(){let v;return eval("v?.a")}try{member()}catch(e){console.log(e.name)}console.log(chain(),hoisted(),before(),jumped(1),jumped(0),written(),evaluated());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function chain(){return 1}function member(){return(void 0).NaN}let u;{let v;console.log(u,v)}function hoisted(){try{return v?.a}catch(e){return e.name}let v}function before(){try{return v?.a}catch(e){return e.name}let v}function jumped(c){try{switch(c){case 0:let v;case 1:return v?.a}}catch(e){return e.name}}function written(){return 1}function evaluated(){let v;return eval("v?.a")}try{member()}catch(e){console.log(e.name)}console.log(chain(),hoisted(),before(),jumped(1),jumped(0),written(),evaluated());
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2},"mangle":true}: code

```
function chain(){return 1}function member(){return(void 0).NaN}let u;{let e;console.log(u,e)}function hoisted(){try{return e?.a}catch(e){return e.name}let e}function before(){try{return e?.a}catch(e){return e.name}let e}function jumped(e){try{switch(e){case 0:let e;case 1:return e?.a}}catch(e){return e.name}}function written(){return 1}function evaluated(){let v;return eval("v?.a")}try{member()}catch(e){console.log(e.name)}console.log(chain(),hoisted(),before(),jumped(1),jumped(0),written(),evaluated());
```

## prints {"mode":"copy"}: code

```
// A `let` nothing sets reads `undefined` where it is surely declared.
function chain() {
	let x;
	x?.y?.();
	return 1;
}
function member() {
	let n;
	return n.NaN;
}
let u;
{
	let v;
	console.log(u, v);
}
function hoisted() {
	try {
		return f();
	} catch (e) {
		return e.name;
	}
	let v;
	function f() {
		return v?.a;
	}
}
function before() {
	try {
		return v?.a;
	} catch (e) {
		return e.name;
	}
	let v;
}
function jumped(c) {
	try {
		switch (c) {
			case 0:
				let v;
			case 1:
				return v?.a;
		}
	} catch (e) {
		return e.name;
	}
}
function written() {
	let v;
	v = { a: 1 };
	return v?.a;
}
function evaluated() {
	let v;
	return eval("v?.a");
}
try {
	member();
} catch (e) {
	console.log(e.name);
}
console.log(chain(), hoisted(), before(), jumped(1), jumped(0), written(), evaluated());

```
