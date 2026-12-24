## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,31] ([31,32] name[32,37] )[37,38] {[39,40] name[42,45] .[45,46] name[46,50] ([50,51] ([54,55] function[55,63] ([64,65] name[65,71] )[71,72] {[73,74] name[78,84] ([84,85] )[85,86] ;[86,87] return[91,97] name[98,104] ;[104,105] }[108,109] )[109,110] ([110,111] name[111,116] )[116,117] )[119,120] ;[120,121] function[123,131] name[132,138] ([138,139] )[139,140] {[141,142] name[145,150] =[151,152] string[153,163|154,162]="declared" ;[163,164] }[166,167] return[169,175] name[176,181] ;[181,182] }[183,184] function[185,193] name[194,200] ([200,201] name[201,206] )[206,207] {[208,209] var[211,214] name[215,219] =[220,221] ([222,223] ([223,224] name[224,230] )[230,231] =>[232,234] ([235,236] name[236,240] [[240,241] num[241,242] ][242,243] ([243,244] )[244,245] ,[245,246] name[247,253] )[253,254] )[254,255] ([255,256] name[256,261] )[261,262] ;[262,263] return[265,271] name[272,276] +/-[277,278] name[279,284] ;[284,285] function[287,295] name[296,302] ([302,303] )[303,304] {[305,306] name[309,314] =[315,316] string[317,325|318,324]="handed" ;[325,326] }[328,329] }[330,331] var[332,335] name[336,340] =[341,342] [[343,344] ([344,345] )[345,346] =>[347,349] name[350,353] .[353,354] name[354,358] ([358,359] string[359,364|360,363]="run" )[364,365] ][365,366] ;[366,367] function[368,376] name[377,383] ([383,384] name[384,389] )[389,390] {[391,392] var[394,397] name[398,404] =[405,406] ([407,408] ([408,409] name[409,413] )[413,414] =>[415,417] {[418,419] name[422,426] .[426,427] name[427,430] ([430,431] )[431,432] ([432,433] )[433,434] ;[434,435] return[438,444] name[445,449] ;[449,450] }[452,453] )[453,454] ([454,455] name[455,460] )[460,461] ;[461,462] return[464,470] name[471,477] +/-[478,479] name[480,485] ;[485,486] function[488,496] name[497,502] ([502,503] )[503,504] {[505,506] name[509,513] .[513,514] name[514,518] ([518,519] name[519,525] )[525,526] ;[526,527] }[529,530] function[532,540] name[541,547] ([547,548] )[548,549] {[550,551] name[554,559] =[560,561] string[562,570|563,569]="stored" ;[570,571] }[573,574] }[575,576] name[577,584] .[584,585] name[585,588] ([588,589] name[589,597] ([597,598] string[598,605|599,604]="first" )[605,606] ,[606,607] name[608,614] ([614,615] string[615,623|616,622]="second" )[623,624] ,[624,625] name[626,632] ([632,633] string[633,640|634,639]="third" )[640,641] ,[641,642] name[643,646] .[646,647] name[647,651] ([651,652] )[652,653] )[653,654] ;[654,655] end=656
```

## parses: tree

```
Program[0,656] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,184]
    id: Identifier[23,31] name="declared"
    params: Identifier[32,37] name="value"
    body: BlockStatement[39,184]
      body[0]: ExpressionStatement[42,121]
        expression: CallExpression[42,120]
          callee: MemberExpression[42,50]
            object: Identifier[42,45] name="log"
            property: Identifier[46,50] name="push"
          arguments: CallExpression[54,117]
            callee: FunctionExpression[55,109]
              params: Identifier[65,71] name="before"
              body: BlockStatement[73,109]
                body[0]: ExpressionStatement[78,87]
                  expression: CallExpression[78,86]
                    callee: Identifier[78,84] name="change"
                body[1]: ReturnStatement[91,105]
                  argument: Identifier[98,104] name="before"
            arguments: Identifier[111,116] name="value"
      body[1]: FunctionDeclaration[123,167]
        id: Identifier[132,138] name="change"
        body: BlockStatement[141,167]
          body: ExpressionStatement[145,164]
            expression: AssignmentExpression[145,163] operator="="
              left: Identifier[145,150] name="value"
              right: Literal[153,163] value="declared" raw="\"declared\""
      body[2]: ReturnStatement[169,182]
        argument: Identifier[176,181] name="value"
  body[2]: FunctionDeclaration[185,331]
    id: Identifier[194,200] name="handed"
    params: Identifier[201,206] name="value"
    body: BlockStatement[208,331]
      body[0]: VariableDeclaration[211,263] kind="var"
        declarations: VariableDeclarator[215,262]
          id: Identifier[215,219] name="held"
          init: CallExpression[222,262]
            callee: ArrowFunctionExpression[223,254] expression
              params: Identifier[224,230] name="before"
              body: SequenceExpression[236,253]
                expressions[0]: CallExpression[236,245]
                  callee: MemberExpression[236,243] computed
                    object: Identifier[236,240] name="runs"
                    property: Literal[241,242] value=0 raw="0"
                expressions[1]: Identifier[247,253] name="before"
            arguments: Identifier[256,261] name="value"
      body[1]: ReturnStatement[265,285]
        argument: BinaryExpression[272,284] operator="+"
          left: Identifier[272,276] name="held"
          right: Identifier[279,284] name="value"
      body[2]: FunctionDeclaration[287,329]
        id: Identifier[296,302] name="change"
        body: BlockStatement[305,329]
          body: ExpressionStatement[309,326]
            expression: AssignmentExpression[309,325] operator="="
              left: Identifier[309,314] name="value"
              right: Literal[317,325] value="handed" raw="\"handed\""
  body[3]: VariableDeclaration[332,367] kind="var"
    declarations: VariableDeclarator[336,366]
      id: Identifier[336,340] name="runs"
      init: ArrayExpression[343,366]
        elements: ArrowFunctionExpression[344,365] expression
          body: CallExpression[350,365]
            callee: MemberExpression[350,358]
              object: Identifier[350,353] name="log"
              property: Identifier[354,358] name="push"
            arguments: Literal[359,364] value="run" raw="\"run\""
  body[4]: FunctionDeclaration[368,576]
    id: Identifier[377,383] name="stored"
    params: Identifier[384,389] name="value"
    body: BlockStatement[391,576]
      body[0]: VariableDeclaration[394,462] kind="var"
        declarations: VariableDeclarator[398,461]
          id: Identifier[398,404] name="before"
          init: CallExpression[407,461]
            callee: ArrowFunctionExpression[408,453]
              params: Identifier[409,413] name="held"
              body: BlockStatement[418,453]
                body[0]: ExpressionStatement[422,435]
                  expression: CallExpression[422,434]
                    callee: CallExpression[422,432]
                      callee: MemberExpression[422,430]
                        object: Identifier[422,426] name="runs"
                        property: Identifier[427,430] name="pop"
                body[1]: ReturnStatement[438,450]
                  argument: Identifier[445,449] name="held"
            arguments: Identifier[455,460] name="value"
      body[1]: ReturnStatement[464,486]
        argument: BinaryExpression[471,485] operator="+"
          left: Identifier[471,477] name="before"
          right: Identifier[480,485] name="value"
      body[2]: FunctionDeclaration[488,530]
        id: Identifier[497,502] name="store"
        body: BlockStatement[505,530]
          body: ExpressionStatement[509,527]
            expression: CallExpression[509,526]
              callee: MemberExpression[509,518]
                object: Identifier[509,513] name="runs"
                property: Identifier[514,518] name="push"
              arguments: Identifier[519,525] name="change"
      body[3]: FunctionDeclaration[532,574]
        id: Identifier[541,547] name="change"
        body: BlockStatement[550,574]
          body: ExpressionStatement[554,571]
            expression: AssignmentExpression[554,570] operator="="
              left: Identifier[554,559] name="value"
              right: Literal[562,570] value="stored" raw="\"stored\""
  body[5]: ExpressionStatement[577,655]
    expression: CallExpression[577,654]
      callee: MemberExpression[577,588]
        object: Identifier[577,584] name="console"
        property: Identifier[585,588] name="log"
      arguments[0]: CallExpression[589,606]
        callee: Identifier[589,597] name="declared"
        arguments: Literal[598,605] value="first" raw="\"first\""
      arguments[1]: CallExpression[608,624]
        callee: Identifier[608,614] name="handed"
        arguments: Literal[615,623] value="second" raw="\"second\""
      arguments[2]: CallExpression[626,641]
        callee: Identifier[626,632] name="stored"
        arguments: Literal[633,640] value="third" raw="\"third\""
      arguments[3]: CallExpression[643,653]
        callee: MemberExpression[643,651]
          object: Identifier[643,646] name="log"
          property: Identifier[647,651] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function declared(value) {
  log.push(
    function (before) {
      change();
      return before;
    }(value)
  );
  function change() {
    value = "declared";
  }
  return value;
}
function handed(value) {
  var held = ((before) => (runs[0](), before))(value);
  return held + value;
  function change() {
    value = "handed";
  }
}
var runs = [() => log.push("run")];
function stored(value) {
  var before =
    (
      (held) => {
        runs.pop()();
        return held;
      }
    )(value);
  return before + value;
  function store() {
    runs.push(change);
  }
  function change() {
    value = "stored";
  }
}
console.log(declared("first"), handed("second"), stored("third"), log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function declared(value){log.push(function(before){change();return before}(value));function change(){value="declared"}return value}function handed(value){var held=(before=>(runs[0](),before))(value);return held+value;function change(){value="handed"}}var runs=[()=>log.push("run")];function stored(value){var before=(held=>{runs.pop()();return held})(value);return before+value;function store(){runs.push(change)}function change(){value="stored"}}console.log(declared("first"),handed("second"),stored("third"),log.join());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var log=[];function declared(e){return log.push(function(n){return e="declared",n}(e)),e}function handed(e){return(e=>(runs[0](),e))(e)+e}var runs=[()=>log.push("run")];function stored(e){return(e=>(runs.pop()(),e))(e)+e}console.log(declared("first"),handed("second"),stored("third"),log.join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var log=[],runs=[()=>log.push("run")];console.log(function(value){return log.push(function(before){return value="declared",before}(value)),value}("first"),function(value){return(before=>(runs[0](),before))(value)+value}("second"),function(value){return(held=>(runs.pop()(),held))(value)+value}("third"),log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function declared(value) {
	log.push(
		(function (before) {
			change();
			return before;
		})(value)
	);
	function change() {
		value = "declared";
	}
	return value;
}
function handed(value) {
	var held = ((before) => (runs[0](), before))(value);
	return held + value;
	function change() {
		value = "handed";
	}
}
var runs = [() => log.push("run")];
function stored(value) {
	var before = ((held) => {
		runs.pop()();
		return held;
	})(value);
	return before + value;
	function store() {
		runs.push(change);
	}
	function change() {
		value = "stored";
	}
}
console.log(declared("first"), handed("second"), stored("third"), log.join());

```
