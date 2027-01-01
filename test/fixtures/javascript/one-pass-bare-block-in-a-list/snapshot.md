## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,26] ([26,27] name[27,31] ,[31,32] name[33,37] )[37,38] {[39,40] function[42,50] name[51,59] ([59,60] )[60,61] {[62,63] var[66,69] name[70,75] ;[75,76] name[79,84] =[85,86] name[87,91] ([91,92] )[92,93] ;[93,94] {[97,98] name[102,106] ([106,107] name[107,112] )[112,113] ;[113,114] }[117,118] }[120,121] function[123,131] name[132,140] ([140,141] )[141,142] {[143,144] var[147,150] name[151,156] =[157,158] name[159,163] ([163,164] )[164,165] ;[165,166] {[169,170] name[174,178] ([178,179] name[179,184] +/-[185,186] num[187,188] )[188,189] ;[189,190] }[193,194] }[196,197] function[199,207] name[208,214] ([214,215] )[215,216] {[217,218] var[221,224] name[225,226] ;[226,227] try[230,233] {[234,235] throw[239,244] new[245,248] name[249,254] ([254,255] string[255,258|256,257]="x" )[258,259] ;[259,260] }[263,264] catch[265,270] ([271,272] name[272,277] )[277,278] {[279,280] name[284,285] =[286,287] name[288,293] ;[293,294] {[298,299] name[304,308] ([308,309] name[309,310] .[310,311] name[311,318] )[318,319] ;[319,320] }[324,325] return[329,335] null[336,340] ;[340,341] }[344,345] }[347,348] name[350,358] ([358,359] )[359,360] ;[360,361] name[363,371] ([371,372] )[372,373] ;[373,374] name[376,382] ([382,383] )[383,384] ;[384,385] }[386,387] function[388,396] name[397,403] ([403,404] )[404,405] {[406,407] {[409,410] function[413,421] name[422,427] ([427,428] )[428,429] {[430,431] return[435,441] string[442,449|443,448]="inner" ;[449,450] }[453,454] }[456,457] return[459,465] typeof[466,472] name[473,478] ;[478,479] }[480,481] name[482,485] ([485,486] function[488,496] ([497,498] )[498,499] {[500,501] name[504,507] .[507,508] name[508,512] ([512,513] string[513,519|514,518]="made" )[519,520] ;[520,521] return[524,530] name[531,534] .[534,535] name[535,541] ;[541,542] }[544,545] ,[545,546] function[548,556] ([557,558] name[558,563] )[563,564] {[565,566] name[569,572] .[572,573] name[573,577] ([577,578] name[578,583] )[583,584] ;[584,585] }[587,588] )[589,590] ;[590,591] name[592,599] .[599,600] name[600,603] ([603,604] name[604,610] ([610,611] )[611,612] ,[612,613] name[614,617] )[617,618] ;[618,619] end=620
```

## parses: tree

```
Program[0,620] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,387]
    id: Identifier[23,26] name="run"
    params[0]: Identifier[27,31] name="make"
    params[1]: Identifier[33,37] name="sink"
    body: BlockStatement[39,387]
      body[0]: FunctionDeclaration[42,121]
        id: Identifier[51,59] name="assigned"
        body: BlockStatement[62,121]
          body[0]: VariableDeclaration[66,76] kind="var"
            declarations: VariableDeclarator[70,75]
              id: Identifier[70,75] name="value"
          body[1]: ExpressionStatement[79,94]
            expression: AssignmentExpression[79,93] operator="="
              left: Identifier[79,84] name="value"
              right: CallExpression[87,93]
                callee: Identifier[87,91] name="make"
          body[2]: BlockStatement[97,118]
            body: ExpressionStatement[102,114]
              expression: CallExpression[102,113]
                callee: Identifier[102,106] name="sink"
                arguments: Identifier[107,112] name="value"
      body[1]: FunctionDeclaration[123,197]
        id: Identifier[132,140] name="declared"
        body: BlockStatement[143,197]
          body[0]: VariableDeclaration[147,166] kind="var"
            declarations: VariableDeclarator[151,165]
              id: Identifier[151,156] name="value"
              init: CallExpression[159,165]
                callee: Identifier[159,163] name="make"
          body[1]: BlockStatement[169,194]
            body: ExpressionStatement[174,190]
              expression: CallExpression[174,189]
                callee: Identifier[174,178] name="sink"
                arguments: BinaryExpression[179,188] operator="+"
                  left: Identifier[179,184] name="value"
                  right: Literal[187,188] value=1 raw="1"
      body[2]: FunctionDeclaration[199,348]
        id: Identifier[208,214] name="caught"
        body: BlockStatement[217,348]
          body[0]: VariableDeclaration[221,227] kind="var"
            declarations: VariableDeclarator[225,226]
              id: Identifier[225,226] name="e"
          body[1]: TryStatement[230,345]
            block: BlockStatement[234,264]
              body: ThrowStatement[239,260]
                argument: NewExpression[245,259]
                  callee: Identifier[249,254] name="Error"
                  arguments: Literal[255,258] value="x" raw="\"x\""
            handler: CatchClause[265,345]
              param: Identifier[272,277] name="error"
              body: BlockStatement[279,345]
                body[0]: ExpressionStatement[284,294]
                  expression: AssignmentExpression[284,293] operator="="
                    left: Identifier[284,285] name="e"
                    right: Identifier[288,293] name="error"
                body[1]: BlockStatement[298,325]
                  body: ExpressionStatement[304,320]
                    expression: CallExpression[304,319]
                      callee: Identifier[304,308] name="sink"
                      arguments: MemberExpression[309,318]
                        object: Identifier[309,310] name="e"
                        property: Identifier[311,318] name="message"
                body[2]: ReturnStatement[329,341]
                  argument: Literal[336,340] raw="null"
      body[3]: ExpressionStatement[350,361]
        expression: CallExpression[350,360]
          callee: Identifier[350,358] name="assigned"
      body[4]: ExpressionStatement[363,374]
        expression: CallExpression[363,373]
          callee: Identifier[363,371] name="declared"
      body[5]: ExpressionStatement[376,385]
        expression: CallExpression[376,384]
          callee: Identifier[376,382] name="caught"
  body[2]: FunctionDeclaration[388,481]
    id: Identifier[397,403] name="scoped"
    body: BlockStatement[406,481]
      body[0]: BlockStatement[409,457]
        body: FunctionDeclaration[413,454]
          id: Identifier[422,427] name="inner"
          body: BlockStatement[430,454]
            body: ReturnStatement[435,450]
              argument: Literal[442,449] value="inner" raw="\"inner\""
      body[1]: ReturnStatement[459,479]
        argument: UnaryExpression[466,478] prefix operator="typeof"
          argument: Identifier[473,478] name="inner"
  body[3]: ExpressionStatement[482,591]
    expression: CallExpression[482,590]
      callee: Identifier[482,485] name="run"
      arguments[0]: FunctionExpression[488,545]
        body: BlockStatement[500,545]
          body[0]: ExpressionStatement[504,521]
            expression: CallExpression[504,520]
              callee: MemberExpression[504,512]
                object: Identifier[504,507] name="log"
                property: Identifier[508,512] name="push"
              arguments: Literal[513,519] value="made" raw="\"made\""
          body[1]: ReturnStatement[524,542]
            argument: MemberExpression[531,541]
              object: Identifier[531,534] name="log"
              property: Identifier[535,541] name="length"
      arguments[1]: FunctionExpression[548,588]
        params: Identifier[558,563] name="value"
        body: BlockStatement[565,588]
          body: ExpressionStatement[569,585]
            expression: CallExpression[569,584]
              callee: MemberExpression[569,577]
                object: Identifier[569,572] name="log"
                property: Identifier[573,577] name="push"
              arguments: Identifier[578,583] name="value"
  body[4]: ExpressionStatement[592,619]
    expression: CallExpression[592,618]
      callee: MemberExpression[592,603]
        object: Identifier[592,599] name="console"
        property: Identifier[600,603] name="log"
      arguments[0]: CallExpression[604,612]
        callee: Identifier[604,610] name="scoped"
      arguments[1]: Identifier[614,617] name="log"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function run(make, sink) {
  function assigned() {
    var value;
    value = make();
    {
      sink(value);
    }
  }
  function declared() {
    var value = make();
    {
      sink(value + 1);
    }
  }
  function caught() {
    var e;
    try {
      throw new Error("x");
    } catch (error) {
      e = error;
      {
        sink(e.message);
      }
      return null;
    }
  }
  assigned();
  declared();
  caught();
}
function scoped() {
  {
    function inner() {
      return "inner";
    }
  }
  return typeof inner;
}
run(
  function () {
    log.push("made");
    return log.length;
  },
  function (value) {
    log.push(value);
  }
);
console.log(scoped(), log);
```

## prints {"mode":"minify"}: code

```
var log=[];function run(make,sink){function assigned(){var value;value=make();{sink(value)}}function declared(){var value=make();{sink(value+1)}}function caught(){var e;try{throw new Error("x")}catch(error){e=error;{sink(e.message)}return null}}assigned();declared();caught()}function scoped(){{function inner(){return"inner"}}return typeof inner}run(function(){log.push("made");return log.length},function(value){log.push(value)});console.log(scoped(),log);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function run(make,sink){sink(make());sink(make()+1);(function(){try{throw Error("x")}catch(error){sink(error.message);return}})()}function scoped(){{function inner(){return"inner"}}return typeof inner}run(function(){return log.push("made"),log.length},function(value){log.push(value)});console.log(scoped(),log);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var log=[];function run(r,n){n(r()),n(r()+1),function(){try{throw Error("x")}catch(r){n(r.message);return}}()}function scoped(){{function r(){return"inner"}}return typeof r}run(function(){return log.push("made"),log.length},function(r){log.push(r)}),console.log(scoped(),log);
```

## prints {"mode":"copy"}: code

```
var log = [];
function run(make, sink) {
	function assigned() {
		var value;
		value = make();
		{
			sink(value);
		}
	}
	function declared() {
		var value = make();
		{
			sink(value + 1);
		}
	}
	function caught() {
		var e;
		try {
			throw new Error("x");
		} catch (error) {
			e = error;
			{
				sink(e.message);
			}
			return null;
		}
	}
	assigned();
	declared();
	caught();
}
function scoped() {
	{
		function inner() {
			return "inner";
		}
	}
	return typeof inner;
}
run(
	function () {
		log.push("made");
		return log.length;
	},
	function (value) {
		log.push(value);
	}
);
console.log(scoped(), log);

```
