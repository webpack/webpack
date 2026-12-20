## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] const[16,21] name[22,26] =[27,28] [[29,30] ][30,31] ;[31,32] name[34,40] .[40,41] name[41,55] ([55,56] name[56,62] .[62,63] name[63,77] ([77,78] function[78,86] ([87,88] )[88,89] {[90,91] }[91,92] )[92,93] ,[93,94] {[95,96] name[99,102] name[103,111] ([111,112] name[112,117] )[117,118] {[119,120] name[124,128] .[128,129] name[129,133] ([133,134] name[134,139] )[139,140] ;[140,141] }[144,145] }[147,148] )[148,149] ;[149,150] function[152,160] name[161,164] ([164,165] )[165,166] {[167,168] function[171,179] name[180,185] ([185,186] )[186,187] {[188,189] }[189,190] name[193,198] .[198,199] name[199,204] =[205,206] num[207,208] ;[208,209] name[212,217] .[217,218] name[218,226] =[227,228] num[229,230] ;[230,231] class[234,239] name[240,245] {[246,247] }[247,248] name[251,256] .[256,257] name[257,262] =[263,264] num[265,266] ;[266,267] name[270,275] .[275,276] name[276,284] =[285,286] num[287,288] ;[288,289] }[291,292] name[294,297] ([297,298] )[298,299] ;[299,300] name[302,309] .[309,310] name[310,313] ([313,314] name[314,318] .[318,319] name[319,323] ([323,324] string[324,327|325,326]="," )[327,328] )[328,329] ;[329,330] }[331,332] )[332,333] ([333,334] )[334,335] ;[335,336] end=337
```

## parses: tree

```
Program[0,337] sourceType="module"
  body: ExpressionStatement[0,336]
    expression: CallExpression[0,335]
      callee: FunctionExpression[1,332]
        body: BlockStatement[13,332]
          body[0]: VariableDeclaration[16,32] kind="const"
            declarations: VariableDeclarator[22,31]
              id: Identifier[22,26] name="seen"
              init: ArrayExpression[29,31]
          body[1]: ExpressionStatement[34,150]
            expression: CallExpression[34,149]
              callee: MemberExpression[34,55]
                object: Identifier[34,40] name="Object"
                property: Identifier[41,55] name="setPrototypeOf"
              arguments[0]: CallExpression[56,93]
                callee: MemberExpression[56,77]
                  object: Identifier[56,62] name="Object"
                  property: Identifier[63,77] name="getPrototypeOf"
                arguments: FunctionExpression[78,92]
                  body: BlockStatement[90,92]
              arguments[1]: ObjectExpression[95,148]
                properties: Property[99,145] kind="set"
                  key: Identifier[103,111] name="observed"
                  value: FunctionExpression[111,145]
                    params: Identifier[112,117] name="value"
                    body: BlockStatement[119,145]
                      body: ExpressionStatement[124,141]
                        expression: CallExpression[124,140]
                          callee: MemberExpression[124,133]
                            object: Identifier[124,128] name="seen"
                            property: Identifier[129,133] name="push"
                          arguments: Identifier[134,139] name="value"
          body[2]: FunctionDeclaration[152,292]
            id: Identifier[161,164] name="run"
            body: BlockStatement[167,292]
              body[0]: FunctionDeclaration[171,190]
                id: Identifier[180,185] name="local"
                body: BlockStatement[188,190]
              body[1]: ExpressionStatement[193,209]
                expression: AssignmentExpression[193,208] operator="="
                  left: MemberExpression[193,204]
                    object: Identifier[193,198] name="local"
                    property: Identifier[199,204] name="saved"
                  right: Literal[207,208] value=1 raw="1"
              body[2]: ExpressionStatement[212,231]
                expression: AssignmentExpression[212,230] operator="="
                  left: MemberExpression[212,226]
                    object: Identifier[212,217] name="local"
                    property: Identifier[218,226] name="observed"
                  right: Literal[229,230] value=2 raw="2"
              body[3]: ClassDeclaration[234,248]
                id: Identifier[240,245] name="Plain"
                body: ClassBody[246,248]
              body[4]: ExpressionStatement[251,267]
                expression: AssignmentExpression[251,266] operator="="
                  left: MemberExpression[251,262]
                    object: Identifier[251,256] name="Plain"
                    property: Identifier[257,262] name="saved"
                  right: Literal[265,266] value=3 raw="3"
              body[5]: ExpressionStatement[270,289]
                expression: AssignmentExpression[270,288] operator="="
                  left: MemberExpression[270,284]
                    object: Identifier[270,275] name="Plain"
                    property: Identifier[276,284] name="observed"
                  right: Literal[287,288] value=4 raw="4"
          body[3]: ExpressionStatement[294,300]
            expression: CallExpression[294,299]
              callee: Identifier[294,297] name="run"
          body[4]: ExpressionStatement[302,330]
            expression: CallExpression[302,329]
              callee: MemberExpression[302,313]
                object: Identifier[302,309] name="console"
                property: Identifier[310,313] name="log"
              arguments: CallExpression[314,328]
                callee: MemberExpression[314,323]
                  object: Identifier[314,318] name="seen"
                  property: Identifier[319,323] name="join"
                arguments: Literal[324,327] value="," raw="\",\""
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    const seen = [];
    Object.setPrototypeOf(Object.getPrototypeOf(function () {}), {
      set observed(value) {
        seen.push(value);
      },
    });
    function run() {
      function local() {}
      local.saved = 1;
      local.observed = 2;
      class Plain {}
      Plain.saved = 3;
      Plain.observed = 4;
    }
    run();
    console.log(seen.join(","));
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){const seen=[];Object.setPrototypeOf(Object.getPrototypeOf(function(){}),{set observed(value){seen.push(value)}});function run(){function local(){}local.saved=1;local.observed=2;class Plain{}Plain.saved=3;Plain.observed=4}run();console.log(seen.join(","))})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
{let seen=[];Object.setPrototypeOf(Object.getPrototypeOf(function(){}),{set observed(value){seen.push(value)}}),function(){function local(){}local.saved=1,local.observed=2;class Plain{}Plain.saved=3,Plain.observed=4}(),console.log(seen.join(","))}
```

## prints {"mode":"copy"}: code

```
(function () {
	const seen = [];
	Object.setPrototypeOf(Object.getPrototypeOf(function () {}), {
		set observed(value) {
			seen.push(value);
		}
	});
	function run() {
		function local() {}
		local.saved = 1;
		local.observed = 2;
		class Plain {}
		Plain.saved = 3;
		Plain.observed = 4;
	}
	run();
	console.log(seen.join(","));
})();

```
