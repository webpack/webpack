## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] function[16,24] name[25,32] ([32,33] name[33,34] )[34,35] {[36,37] }[37,38] function[40,48] name[49,54] ([54,55] name[55,56] )[56,57] {[58,59] }[59,60] var[62,65] name[66,69] =[70,71] [[72,73] ][73,74] ;[74,75] var[77,80] name[81,88] =[89,90] {[91,92] name[95,99] :[99,100] function[101,109] ([110,111] )[111,112] {[113,114] name[118,121] .[121,122] name[122,126] ([126,127] string[127,133|128,132]="rect" )[133,134] ;[134,135] return[139,145] num[146,147] ;[147,148] }[151,152] ,[152,153] name[156,159] name[160,161] ([161,162] )[162,163] {[164,165] name[169,172] .[172,173] name[173,177] ([177,178] string[178,181|179,180]="x" )[181,182] ;[182,183] return[187,193] num[194,195] ;[195,196] }[199,200] }[202,203] ;[203,204] name[206,213] .[213,214] name[214,217] ([217,218] name[218,225] ([225,226] name[226,233] )[233,234] ?[235,236] name[237,242] ([242,243] name[243,250] )[250,251] :[252,253] name[254,261] .[261,262] name[262,266] ([266,267] )[267,268] )[268,269] ;[269,270] name[272,279] .[279,280] name[280,283] ([283,284] ([287,288] function[288,296] ([297,298] name[298,299] )[299,300] {[301,302] }[302,303] )[303,304] ([304,305] name[305,312] )[312,313] ?[314,315] num[316,317] :[318,319] num[320,321] ,[321,322] ([325,326] function[326,334] ([335,336] )[336,337] {[338,339] }[339,340] )[340,341] ([341,342] name[342,349] .[349,350] name[350,351] )[351,352] ?[353,354] num[355,356] :[357,358] num[359,360] ,[360,361] ([364,365] name[365,370] function[371,379] ([380,381] )[381,382] {[383,384] }[384,385] )[385,386] ([386,387] )[387,388] ?[389,390] num[391,392] :[393,394] num[395,396] ,[396,397] ([400,401] function[401,409] ([410,411] )[411,412] {[413,414] return[418,424] ;[424,425] }[428,429] )[429,430] ([430,431] )[431,432] ||[433,435] num[436,437] )[439,440] ;[440,441] ([443,444] function[444,452] ([453,454] )[454,455] {[456,457] }[457,458] )[458,459] ([459,460] name[460,467] .[467,468] name[468,469] )[469,470] ;[470,471] name[473,480] .[480,481] name[481,484] ([484,485] name[485,488] .[488,489] name[489,493] ([493,494] )[494,495] )[495,496] ;[496,497] }[498,499] )[499,500] ([500,501] )[501,502] ;[502,503] end=504
```

## parses: tree

```
Program[0,504] sourceType="module"
  body: ExpressionStatement[0,503]
    expression: CallExpression[0,502]
      callee: FunctionExpression[1,499]
        body: BlockStatement[13,499]
          body[0]: FunctionDeclaration[16,38]
            id: Identifier[25,32] name="measure"
            params: Identifier[33,34] name="t"
            body: BlockStatement[36,38]
          body[1]: FunctionDeclaration[40,60]
            id: Identifier[49,54] name="scale"
            params: Identifier[55,56] name="t"
            body: BlockStatement[58,60]
          body[2]: VariableDeclaration[62,75] kind="var"
            declarations: VariableDeclarator[66,74]
              id: Identifier[66,69] name="log"
              init: ArrayExpression[72,74]
          body[3]: VariableDeclaration[77,204] kind="var"
            declarations: VariableDeclarator[81,203]
              id: Identifier[81,88] name="element"
              init: ObjectExpression[91,203]
                properties[0]: Property[95,152] kind="init"
                  key: Identifier[95,99] name="rect"
                  value: FunctionExpression[101,152]
                    body: BlockStatement[113,152]
                      body[0]: ExpressionStatement[118,135]
                        expression: CallExpression[118,134]
                          callee: MemberExpression[118,126]
                            object: Identifier[118,121] name="log"
                            property: Identifier[122,126] name="push"
                          arguments: Literal[127,133] value="rect" raw="\"rect\""
                      body[1]: ReturnStatement[139,148]
                        argument: Literal[146,147] value=1 raw="1"
                properties[1]: Property[156,200] kind="get"
                  key: Identifier[160,161] name="x"
                  value: FunctionExpression[161,200]
                    body: BlockStatement[164,200]
                      body[0]: ExpressionStatement[169,183]
                        expression: CallExpression[169,182]
                          callee: MemberExpression[169,177]
                            object: Identifier[169,172] name="log"
                            property: Identifier[173,177] name="push"
                          arguments: Literal[178,181] value="x" raw="\"x\""
                      body[1]: ReturnStatement[187,196]
                        argument: Literal[194,195] value=2 raw="2"
          body[4]: ExpressionStatement[206,270]
            expression: CallExpression[206,269]
              callee: MemberExpression[206,217]
                object: Identifier[206,213] name="console"
                property: Identifier[214,217] name="log"
              arguments: ConditionalExpression[218,268]
                test: CallExpression[218,234]
                  callee: Identifier[218,225] name="measure"
                  arguments: Identifier[226,233] name="element"
                consequent: CallExpression[237,251]
                  callee: Identifier[237,242] name="scale"
                  arguments: Identifier[243,250] name="element"
                alternate: CallExpression[254,268]
                  callee: MemberExpression[254,266]
                    object: Identifier[254,261] name="element"
                    property: Identifier[262,266] name="rect"
          body[5]: ExpressionStatement[272,441]
            expression: CallExpression[272,440]
              callee: MemberExpression[272,283]
                object: Identifier[272,279] name="console"
                property: Identifier[280,283] name="log"
              arguments[0]: ConditionalExpression[287,321]
                test: CallExpression[287,313]
                  callee: FunctionExpression[288,303]
                    params: Identifier[298,299] name="t"
                    body: BlockStatement[301,303]
                  arguments: Identifier[305,312] name="element"
                consequent: Literal[316,317] value=1 raw="1"
                alternate: Literal[320,321] value=2 raw="2"
              arguments[1]: ConditionalExpression[325,360]
                test: CallExpression[325,352]
                  callee: FunctionExpression[326,340]
                    body: BlockStatement[338,340]
                  arguments: MemberExpression[342,351]
                    object: Identifier[342,349] name="element"
                    property: Identifier[350,351] name="x"
                consequent: Literal[355,356] value=3 raw="3"
                alternate: Literal[359,360] value=4 raw="4"
              arguments[2]: ConditionalExpression[364,396]
                test: CallExpression[364,388]
                  callee: FunctionExpression[365,385] async
                    body: BlockStatement[383,385]
                consequent: Literal[391,392] value=5 raw="5"
                alternate: Literal[395,396] value=6 raw="6"
              arguments[3]: LogicalExpression[400,437] operator="||"
                left: CallExpression[400,432]
                  callee: FunctionExpression[401,429]
                    body: BlockStatement[413,429]
                      body: ReturnStatement[418,425]
                right: Literal[436,437] value=7 raw="7"
          body[6]: ExpressionStatement[443,471]
            expression: CallExpression[443,470]
              callee: FunctionExpression[444,458]
                body: BlockStatement[456,458]
              arguments: MemberExpression[460,469]
                object: Identifier[460,467] name="element"
                property: Identifier[468,469] name="x"
          body[7]: ExpressionStatement[473,497]
            expression: CallExpression[473,496]
              callee: MemberExpression[473,484]
                object: Identifier[473,480] name="console"
                property: Identifier[481,484] name="log"
              arguments: CallExpression[485,495]
                callee: MemberExpression[485,493]
                  object: Identifier[485,488] name="log"
                  property: Identifier[489,493] name="join"
```

## prints {"mode":"beautify"}: code

```
(
  function() {
    function measure(t) {}
    function scale(t) {}
    var log = [];
    var element =
      {
        rect: function() {
          log.push("rect");
          return 1;
        },
        get x() {
          log.push("x");
          return 2;
        }
      };
    console.log(measure(element) ? scale(element) : element.rect());
    console.log(
      function(t) {}(element) ? 1 : 2,
      function() {}(element.x) ? 3 : 4,
      async function() {}() ? 5 : 6,
      function() {
          return;
        }() ||
        7
    );
    (function() {})(element.x);
    console.log(log.join());
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){function measure(t){}function scale(t){}var log=[];var element={rect:function(){log.push("rect");return 1},get x(){log.push("x");return 2}};console.log(measure(element)?scale(element):element.rect());console.log(function(t){}(element)?1:2,function(){}(element.x)?3:4,async function(){}()?5:6,function(){return}()||7);(function(){})(element.x);console.log(log.join())})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
(function(){var log=[],element={rect:function(){return log.push("rect"),1},get x(){return log.push("x"),2}};console.log(element.rect()),console.log(2,(element.x,4),async function(){}()?5:6,7),element.x,console.log(log.join())})();
```

## prints {"mode":"copy"}: code

```
(function () {
	function measure(t) {}
	function scale(t) {}
	var log = [];
	var element = {
		rect: function () {
			log.push("rect");
			return 1;
		},
		get x() {
			log.push("x");
			return 2;
		}
	};
	console.log(measure(element) ? scale(element) : element.rect());
	console.log(
		(function (t) {})(element) ? 1 : 2,
		(function () {})(element.x) ? 3 : 4,
		(async function () {})() ? 5 : 6,
		(function () {
			return;
		})() || 7
	);
	(function () {})(element.x);
	console.log(log.join());
})();

```
