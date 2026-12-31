## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] function[16,24] name[25,32] ([32,33] )[33,34] {[35,36] return[37,43] num[44,45] ;[45,46] }[47,48] name[50,57] =[58,59] function[60,68] ([69,70] )[70,71] {[72,73] return[74,80] string[81,84|82,83]="0" ;[84,85] }[86,87] ;[87,88] name[90,97] .[97,98] name[98,101] ([101,102] string[102,111|103,110]="mutable" ,[111,112] name[113,120] ([120,121] )[121,122] ==/!=/===/!==[123,126] num[127,128] )[128,129] ;[129,130] ([132,133] function[133,141] ([142,143] )[143,144] {[145,146] function[149,157] name[158,164] ([164,165] )[165,166] {[167,168] return[169,175] num[176,177] ;[177,178] }[179,180] name[183,187] ([187,188] string[188,226|189,225]="pinned = function () { return '0'; }" )[226,227] ;[227,228] name[231,238] .[238,239] name[239,242] ([242,243] string[243,249|244,248]="eval" ,[249,250] name[251,257] ([257,258] )[258,259] ==/!=/===/!==[260,263] num[264,265] )[265,266] ;[266,267] }[269,270] )[270,271] ([271,272] )[272,273] ;[273,274] const[276,281] name[282,288] =[289,290] {[291,292] name[295,298] name[299,306] ([306,307] )[307,308] {[309,310] name[314,321] .[321,322] name[322,325] ([325,326] string[326,334|327,333]="callee" )[334,335] ;[335,336] return[340,346] function[347,355] ([356,357] )[357,358] {[359,360] name[361,368] .[368,369] name[369,372] ([372,373] string[373,379|374,378]="call" )[379,380] ;[380,381] return[382,388] string[389,392|390,391]="0" ;[392,393] }[394,395] ;[395,396] }[399,400] }[402,403] ;[403,404] name[406,413] .[413,414] name[414,417] ([417,418] string[418,426|419,425]="member" ,[426,427] name[428,434] .[434,435] name[435,442] ([442,443] )[443,444] ==/!=/===/!==[445,448] num[449,450] )[450,451] ;[451,452] }[453,454] )[454,455] ([455,456] )[456,457] ;[457,458] end=459
```

## parses: tree

```
Program[0,459] sourceType="module"
  body: ExpressionStatement[0,458]
    expression: CallExpression[0,457]
      callee: FunctionExpression[1,454]
        body: BlockStatement[13,454]
          body[0]: FunctionDeclaration[16,48]
            id: Identifier[25,32] name="mutable"
            body: BlockStatement[35,48]
              body: ReturnStatement[37,46]
                argument: Literal[44,45] value=0 raw="0"
          body[1]: ExpressionStatement[50,88]
            expression: AssignmentExpression[50,87] operator="="
              left: Identifier[50,57] name="mutable"
              right: FunctionExpression[60,87]
                body: BlockStatement[72,87]
                  body: ReturnStatement[74,85]
                    argument: Literal[81,84] value="0" raw="\"0\""
          body[2]: ExpressionStatement[90,130]
            expression: CallExpression[90,129]
              callee: MemberExpression[90,101]
                object: Identifier[90,97] name="console"
                property: Identifier[98,101] name="log"
              arguments[0]: Literal[102,111] value="mutable" raw="\"mutable\""
              arguments[1]: BinaryExpression[113,128] operator="==="
                left: CallExpression[113,122]
                  callee: Identifier[113,120] name="mutable"
                right: Literal[127,128] value=0 raw="0"
          body[3]: ExpressionStatement[132,274]
            expression: CallExpression[132,273]
              callee: FunctionExpression[133,270]
                body: BlockStatement[145,270]
                  body[0]: FunctionDeclaration[149,180]
                    id: Identifier[158,164] name="pinned"
                    body: BlockStatement[167,180]
                      body: ReturnStatement[169,178]
                        argument: Literal[176,177] value=0 raw="0"
                  body[1]: ExpressionStatement[183,228]
                    expression: CallExpression[183,227]
                      callee: Identifier[183,187] name="eval"
                      arguments: Literal[188,226] value="pinned = function () { return '0'; }" raw="\"pinned = function () { return '0'; }\""
                  body[2]: ExpressionStatement[231,267]
                    expression: CallExpression[231,266]
                      callee: MemberExpression[231,242]
                        object: Identifier[231,238] name="console"
                        property: Identifier[239,242] name="log"
                      arguments[0]: Literal[243,249] value="eval" raw="\"eval\""
                      arguments[1]: BinaryExpression[251,265] operator="==="
                        left: CallExpression[251,259]
                          callee: Identifier[251,257] name="pinned"
                        right: Literal[264,265] value=0 raw="0"
          body[4]: VariableDeclaration[276,404] kind="const"
            declarations: VariableDeclarator[282,403]
              id: Identifier[282,288] name="record"
              init: ObjectExpression[291,403]
                properties: Property[295,400] kind="get"
                  key: Identifier[299,306] name="numeric"
                  value: FunctionExpression[306,400]
                    body: BlockStatement[309,400]
                      body[0]: ExpressionStatement[314,336]
                        expression: CallExpression[314,335]
                          callee: MemberExpression[314,325]
                            object: Identifier[314,321] name="console"
                            property: Identifier[322,325] name="log"
                          arguments: Literal[326,334] value="callee" raw="\"callee\""
                      body[1]: ReturnStatement[340,396]
                        argument: FunctionExpression[347,395]
                          body: BlockStatement[359,395]
                            body[0]: ExpressionStatement[361,381]
                              expression: CallExpression[361,380]
                                callee: MemberExpression[361,372]
                                  object: Identifier[361,368] name="console"
                                  property: Identifier[369,372] name="log"
                                arguments: Literal[373,379] value="call" raw="\"call\""
                            body[1]: ReturnStatement[382,393]
                              argument: Literal[389,392] value="0" raw="\"0\""
          body[5]: ExpressionStatement[406,452]
            expression: CallExpression[406,451]
              callee: MemberExpression[406,417]
                object: Identifier[406,413] name="console"
                property: Identifier[414,417] name="log"
              arguments[0]: Literal[418,426] value="member" raw="\"member\""
              arguments[1]: BinaryExpression[428,450] operator="==="
                left: CallExpression[428,444]
                  callee: MemberExpression[428,442]
                    object: Identifier[428,434] name="record"
                    property: Identifier[435,442] name="numeric"
                right: Literal[449,450] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    function mutable() {
      return 0;
    }
    mutable = function () {
      return "0";
    };
    console.log("mutable", mutable() === 0);
    (
      function () {
        function pinned() {
          return 0;
        }
        eval("pinned = function () { return '0'; }");
        console.log("eval", pinned() === 0);
      }
    )();
    const record = {
      get numeric() {
        console.log("callee");
        return function () {
          console.log("call");
          return "0";
        };
      },
    };
    console.log("member", record.numeric() === 0);
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){function mutable(){return 0}mutable=function(){return"0"};console.log("mutable",mutable()===0);(function(){function pinned(){return 0}eval("pinned = function () { return '0'; }");console.log("eval",pinned()===0)})();const record={get numeric(){console.log("callee");return function(){console.log("call");return"0"}}};console.log("member",record.numeric()===0)})();
```

## prints {"mode":"minify","compress":{"inline":false,"collapse_vars":false,"reduce_funcs":false},"mangle":false,"ecma":2020}: code

```
!function(){function mutable(){return 0}console.log(`mutable`,(mutable=function(){return`0`})()===0),function(){function pinned(){return 0}eval(`pinned = function () { return '0'; }`),console.log(`eval`,pinned()===0)}();const record={get numeric(){return console.log(`callee`),function(){return console.log(`call`),`0`}}};console.log(`member`,record.numeric()===0)}();
```

## prints {"mode":"minify","compress":{"inline":false,"collapse_vars":false,"reduce_funcs":false},"mangle":true,"ecma":2020}: code

```
!function(){function mutable(){return 0}console.log(`mutable`,(mutable=function(){return`0`})()===0),function(){function pinned(){return 0}eval(`pinned = function () { return '0'; }`),console.log(`eval`,pinned()===0)}();const record={get numeric(){return console.log(`callee`),function(){return console.log(`call`),`0`}}};console.log(`member`,record.numeric()===0)}();
```

## prints {"mode":"copy"}: code

```
(function () {
	function mutable() { return 0; }
	mutable = function () { return "0"; };
	console.log("mutable", mutable() === 0);
	(function () {
		function pinned() { return 0; }
		eval("pinned = function () { return '0'; }");
		console.log("eval", pinned() === 0);
	})();
	const record = {
		get numeric() {
			console.log("callee");
			return function () { console.log("call"); return "0"; };
		}
	};
	console.log("member", record.numeric() === 0);
})();

```
