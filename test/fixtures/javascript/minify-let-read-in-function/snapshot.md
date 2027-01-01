## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] comment[14,82|16,82|14,16]// function[83,91] name[92,96] ([96,97] )[97,98] {[99,100] name[102,105] name[106,110] =[111,112] num[113,114] ;[114,115] function[117,125] name[126,130] ([130,131] )[131,132] {[133,134] return[137,143] name[144,148] *[149,150] num[151,152] ;[152,153] }[155,156] return[158,164] name[165,169] ([169,170] )[170,171] +/-[172,173] name[174,178] ([178,179] )[179,180] ;[180,181] }[182,183] comment[184,247|186,247|184,186]// function[248,256] name[257,262] ([262,263] )[263,264] {[265,266] try[268,271] {[272,273] name[276,280] ([280,281] )[281,282] ;[282,283] }[285,286] catch[287,292] ([293,294] name[294,299] )[299,300] {[301,302] name[305,308] .[308,309] name[309,313] ([313,314] name[314,319] .[319,320] name[320,324] )[324,325] ;[325,326] }[328,329] name[331,334] name[335,339] =[340,341] num[342,343] ;[343,344] function[346,354] name[355,359] ([359,360] )[360,361] {[362,363] return[366,372] name[373,377] *[378,379] num[380,381] ;[381,382] }[384,385] return[387,393] name[394,398] ([398,399] )[399,400] +/-[401,402] name[403,407] ([407,408] )[408,409] ;[409,410] }[411,412] comment[413,475|415,475|413,415]// function[476,484] name[485,491] ([491,492] name[492,495] )[495,496] {[497,498] function[500,508] name[509,514] ([514,515] )[515,516] {[517,518] return[521,527] name[528,532] ([532,533] )[533,534] +/-[535,536] name[537,541] ([541,542] )[542,543] ;[543,544] }[546,547] if[549,551] ([552,553] name[553,556] )[556,557] {[558,559] try[562,565] {[566,567] name[571,576] ([576,577] )[577,578] ;[578,579] }[582,583] catch[584,589] ([590,591] name[591,596] )[596,597] {[598,599] name[603,606] .[606,607] name[607,611] ([611,612] name[612,617] .[617,618] name[618,622] )[622,623] ;[623,624] }[627,628] }[630,631] name[633,636] name[637,641] =[642,643] num[644,645] ;[645,646] function[648,656] name[657,661] ([661,662] )[662,663] {[664,665] return[668,674] name[675,679] *[680,681] num[682,683] ;[683,684] }[686,687] return[689,695] name[696,701] ([701,702] )[702,703] ;[703,704] }[705,706] name[707,710] .[710,711] name[711,715] ([715,716] name[716,720] ([720,721] )[721,722] ,[722,723] name[724,729] ([729,730] )[730,731] ,[731,732] name[733,739] ([739,740] false[740,745] )[745,746] ,[746,747] name[748,754] ([754,755] true[755,759] )[759,760] )[760,761] ;[761,762] name[763,770] .[770,771] name[771,774] ([774,775] name[775,779] .[779,780] name[780,789] ([789,790] name[790,793] )[793,794] )[794,795] ;[795,796] end=797
```

## parses: tree

```
Program[0,797] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[83,183]
    id: Identifier[92,96] name="late"
    body: BlockStatement[99,183]
      body[0]: VariableDeclaration[102,115] kind="let"
        declarations: VariableDeclarator[106,114]
          id: Identifier[106,110] name="size"
          init: Literal[113,114] value=3 raw="3"
      body[1]: FunctionDeclaration[117,156]
        id: Identifier[126,130] name="read"
        body: BlockStatement[133,156]
          body: ReturnStatement[137,153]
            argument: BinaryExpression[144,152] operator="*"
              left: Identifier[144,148] name="size"
              right: Literal[151,152] value=2 raw="2"
      body[2]: ReturnStatement[158,181]
        argument: BinaryExpression[165,180] operator="+"
          left: CallExpression[165,171]
            callee: Identifier[165,169] name="read"
          right: CallExpression[174,180]
            callee: Identifier[174,178] name="read"
  body[2]: FunctionDeclaration[248,412]
    id: Identifier[257,262] name="early"
    body: BlockStatement[265,412]
      body[0]: TryStatement[268,329]
        block: BlockStatement[272,286]
          body: ExpressionStatement[276,283]
            expression: CallExpression[276,282]
              callee: Identifier[276,280] name="read"
        handler: CatchClause[287,329]
          param: Identifier[294,299] name="error"
          body: BlockStatement[301,329]
            body: ExpressionStatement[305,326]
              expression: CallExpression[305,325]
                callee: MemberExpression[305,313]
                  object: Identifier[305,308] name="log"
                  property: Identifier[309,313] name="push"
                arguments: MemberExpression[314,324]
                  object: Identifier[314,319] name="error"
                  property: Identifier[320,324] name="name"
      body[1]: VariableDeclaration[331,344] kind="let"
        declarations: VariableDeclarator[335,343]
          id: Identifier[335,339] name="size"
          init: Literal[342,343] value=3 raw="3"
      body[2]: FunctionDeclaration[346,385]
        id: Identifier[355,359] name="read"
        body: BlockStatement[362,385]
          body: ReturnStatement[366,382]
            argument: BinaryExpression[373,381] operator="*"
              left: Identifier[373,377] name="size"
              right: Literal[380,381] value=2 raw="2"
      body[3]: ReturnStatement[387,410]
        argument: BinaryExpression[394,409] operator="+"
          left: CallExpression[394,400]
            callee: Identifier[394,398] name="read"
          right: CallExpression[403,409]
            callee: Identifier[403,407] name="read"
  body[3]: FunctionDeclaration[476,706]
    id: Identifier[485,491] name="nested"
    params: Identifier[492,495] name="run"
    body: BlockStatement[497,706]
      body[0]: FunctionDeclaration[500,547]
        id: Identifier[509,514] name="other"
        body: BlockStatement[517,547]
          body: ReturnStatement[521,544]
            argument: BinaryExpression[528,543] operator="+"
              left: CallExpression[528,534]
                callee: Identifier[528,532] name="read"
              right: CallExpression[537,543]
                callee: Identifier[537,541] name="read"
      body[1]: IfStatement[549,631]
        test: Identifier[553,556] name="run"
        consequent: BlockStatement[558,631]
          body: TryStatement[562,628]
            block: BlockStatement[566,583]
              body: ExpressionStatement[571,579]
                expression: CallExpression[571,578]
                  callee: Identifier[571,576] name="other"
            handler: CatchClause[584,628]
              param: Identifier[591,596] name="error"
              body: BlockStatement[598,628]
                body: ExpressionStatement[603,624]
                  expression: CallExpression[603,623]
                    callee: MemberExpression[603,611]
                      object: Identifier[603,606] name="log"
                      property: Identifier[607,611] name="push"
                    arguments: MemberExpression[612,622]
                      object: Identifier[612,617] name="error"
                      property: Identifier[618,622] name="name"
      body[2]: VariableDeclaration[633,646] kind="let"
        declarations: VariableDeclarator[637,645]
          id: Identifier[637,641] name="size"
          init: Literal[644,645] value=3 raw="3"
      body[3]: FunctionDeclaration[648,687]
        id: Identifier[657,661] name="read"
        body: BlockStatement[664,687]
          body: ReturnStatement[668,684]
            argument: BinaryExpression[675,683] operator="*"
              left: Identifier[675,679] name="size"
              right: Literal[682,683] value=2 raw="2"
      body[4]: ReturnStatement[689,704]
        argument: CallExpression[696,703]
          callee: Identifier[696,701] name="other"
  body[4]: ExpressionStatement[707,762]
    expression: CallExpression[707,761]
      callee: MemberExpression[707,715]
        object: Identifier[707,710] name="log"
        property: Identifier[711,715] name="push"
      arguments[0]: CallExpression[716,722]
        callee: Identifier[716,720] name="late"
      arguments[1]: CallExpression[724,731]
        callee: Identifier[724,729] name="early"
      arguments[2]: CallExpression[733,746]
        callee: Identifier[733,739] name="nested"
        arguments: Literal[740,745] value=false raw="false"
      arguments[3]: CallExpression[748,760]
        callee: Identifier[748,754] name="nested"
        arguments: Literal[755,759] value=true raw="true"
  body[5]: ExpressionStatement[763,796]
    expression: CallExpression[763,795]
      callee: MemberExpression[763,774]
        object: Identifier[763,770] name="console"
        property: Identifier[771,774] name="log"
      arguments: CallExpression[775,794]
        callee: MemberExpression[775,789]
          object: Identifier[775,779] name="JSON"
          property: Identifier[780,789] name="stringify"
        arguments: Identifier[790,793] name="log"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function late() {
  let size = 3;
  function read() {
    return size * 2;
  }
  return read() + read();
}
function early() {
  try {
    read();
  } catch (error) {
    log.push(error.name);
  }
  let size = 3;
  function read() {
    return size * 2;
  }
  return read() + read();
}
function nested(run) {
  function other() {
    return read() + read();
  }
  if (run) {
    try {
      other();
    } catch (error) {
      log.push(error.name);
    }
  }
  let size = 3;
  function read() {
    return size * 2;
  }
  return other();
}
log.push(late(), early(), nested(false), nested(true));
console.log(JSON.stringify(log));
```

## prints {"mode":"minify"}: code

```
var log=[];function late(){let size=3;function read(){return size*2}return read()+read()}function early(){try{read()}catch(error){log.push(error.name)}let size=3;function read(){return size*2}return read()+read()}function nested(run){function other(){return read()+read()}if(run){try{other()}catch(error){log.push(error.name)}}let size=3;function read(){return size*2}return other()}log.push(late(),early(),nested(false),nested(true));console.log(JSON.stringify(log));
```

## prints {"mode":"minify","compress":{"pure_conversions":false},"mangle":false}: code

```
var log=[];function late(){return 12}function early(){try{read()}catch(error){log.push(error.name)}let size=3;function read(){return size*2}return read()+read()}function nested(run){function other(){return read()+read()}if(run)try{other()}catch(error){log.push(error.name)}let size=3;function read(){return size*2}return other()}log.push(late(),early(),nested(!1),nested(!0)),console.log(JSON.stringify(log));
```

## prints {"mode":"minify","ecma":2020,"compress":{"pure_conversions":false},"mangle":false}: code

```
var log=[];function late(){return 12}function early(){try{read()}catch(error){log.push(error.name)}let size=3;function read(){return size*2}return read()+read()}function nested(run){function other(){return read()+read()}if(run)try{other()}catch(error){log.push(error.name)}let size=3;function read(){return size*2}return other()}log.push(late(),early(),nested(!1),nested(!0)),console.log(JSON.stringify(log));
```

## prints {"mode":"minify","compress":{"pure_conversions":false},"mangle":false,"module":true}: code

```
var log=[];function nested(run){function other(){return read()+read()}if(run)try{other()}catch(error){log.push(error.name)}let size=3;function read(){return size*2}return other()}log.push(12,function(){try{read()}catch(error){log.push(error.name)}let size=3;function read(){return size*2}return read()+read()}(),nested(!1),nested(!0)),console.log(JSON.stringify(log));
```

## prints {"mode":"minify","compress":{"pure_conversions":false},"mangle":true,"module":true}: code

```
var e=[];function r(r){if(r)try{n()+n()}catch(r){e.push(r.name)}let t=3;function n(){return t*2}return n()+n()}e.push(12,function(){try{t()}catch(r){e.push(r.name)}let r=3;function t(){return r*2}return t()+t()}(),r(!1),r(!0)),console.log(JSON.stringify(e));
```

## prints {"mode":"minify","compress":{"evaluate":false,"pure_conversions":false},"mangle":false,"module":true}: code

```
var log=[];function nested(run){function other(){return read()+read()}if(run)try{other()}catch(error){log.push(error.name)}let size=3;function read(){return size*2}return other()}log.push(function(){function read(){return 6}return read()+read()}(),function(){try{read()}catch(error){log.push(error.name)}let size=3;function read(){return size*2}return read()+read()}(),nested(!1),nested(!0)),console.log(JSON.stringify(log));
```

## prints {"mode":"minify","compress":{"reduce_vars":false,"pure_conversions":false},"mangle":false,"module":true}: code

```
var log=[];function nested(run){function other(){return read()+read()}if(run)try{other()}catch(error){log.push(error.name)}let size=3;function read(){return size*2}return other()}log.push(function(){function read(){return 6}return read()+read()}(),function(){try{read()}catch(error){log.push(error.name)}let size=3;function read(){return size*2}return read()+read()}(),nested(!1),nested(!0)),console.log(JSON.stringify(log));
```

## prints {"mode":"minify","compress":{"defaults":false,"pure_conversions":false},"mangle":false,"module":true}: code

```
var log=[];function nested(run){function other(){return read()+read()}if(run)try{other()}catch(error){log.push(error.name)}let size=3;function read(){return size*2}return other()}log.push(function(){function read(){return 6}return read()+read()}(),function(){try{read()}catch(error){log.push(error.name)}let size=3;function read(){return size*2}return read()+read()}(),nested(!1),nested(!0));console.log(JSON.stringify(log));
```

## prints {"mode":"copy"}: code

```
var log = [];
// A function called only after the `let` is set reads its constant.
function late() {
	let size = 3;
	function read() {
		return size * 2;
	}
	return read() + read();
}
// A call before the declarator would throw, so the read stays.
function early() {
	try {
		read();
	} catch (error) {
		log.push(error.name);
	}
	let size = 3;
	function read() {
		return size * 2;
	}
	return read() + read();
}
// A call from another function may run before the declarator.
function nested(run) {
	function other() {
		return read() + read();
	}
	if (run) {
		try {
			other();
		} catch (error) {
			log.push(error.name);
		}
	}
	let size = 3;
	function read() {
		return size * 2;
	}
	return other();
}
log.push(late(), early(), nested(false), nested(true));
console.log(JSON.stringify(log));

```
