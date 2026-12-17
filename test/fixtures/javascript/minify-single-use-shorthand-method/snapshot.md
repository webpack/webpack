## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] name[16,21] function[22,30] name[31,37] ([37,38] {[38,39] name[40,45] }[46,47] )[47,48] {[49,50] try[53,56] {[57,58] name[62,69] .[69,70] name[70,73] ([73,74] name[74,79] )[79,80] ;[80,81] }[84,85] catch[86,91] ([92,93] name[93,98] )[98,99] {[100,101] name[105,112] .[112,113] name[113,116] ([116,117] name[117,122] )[122,123] ;[123,124] }[127,128] }[130,131] const[133,138] name[139,146] =[147,148] {[149,150] name[153,159] ,[159,160] name[163,166] name[167,173] ([173,174] )[174,175] {[176,177] throw[181,186] name[187,192] ([192,193] string[193,214|194,213]="getter must not run" )[214,215] ;[215,216] }[219,220] }[222,223] ;[223,224] name[226,233] .[233,234] name[234,240] ([240,241] {[241,242] name[243,248] :[248,249] num[250,251] }[252,253] )[253,254] ;[254,255] }[256,257] )[257,258] ([258,259] )[259,260] ;[260,261] ([263,264] function[264,272] ([273,274] )[274,275] {[276,277] function[279,287] name[288,300] ([300,301] )[301,302] {[303,304] name[307,314] .[314,315] name[315,318] ([318,319] this[319,323] .[323,324] name[324,329] )[329,330] ;[330,331] }[333,334] const[336,341] name[342,350] =[351,352] {[353,354] name[355,367] ,[367,368] name[369,374] :[374,375] num[376,377] }[378,379] ;[379,380] name[382,390] .[390,391] name[391,403] ([403,404] )[404,405] ;[405,406] }[407,408] )[408,409] ([409,410] )[410,411] ;[411,412] ([414,415] function[415,423] ([424,425] )[425,426] {[427,428] function[430,438] name[439,445] ([445,446] )[446,447] {[448,449] name[452,459] .[459,460] name[460,463] ([463,464] string[464,472|465,471]="called" )[472,473] ;[473,474] }[476,477] const[479,484] name[485,499] =[500,501] {[502,503] name[506,512] ,[512,513] name[516,519] name[520,527] ([527,528] )[528,529] {[530,531] name[535,542] .[542,543] name[543,546] ([546,547] string[547,556|548,555]="escaped" )[556,557] ;[557,558] }[561,562] }[564,565] ;[565,566] name[568,582] .[582,583] name[583,589] ([589,590] )[590,591] ;[591,592] name[594,601] .[601,602] name[602,605] ([605,606] name[606,620] .[620,621] name[621,628] )[628,629] ;[629,630] }[631,632] )[632,633] ([633,634] )[634,635] ;[635,636] ([638,639] function[639,647] ([648,649] )[649,650] {[651,652] name[654,665] =[666,667] function[668,676] ([677,678] )[678,679] {[680,681] name[684,691] .[691,692] name[692,695] ([695,696] this[696,700] .[700,701] name[701,706] )[706,707] ;[707,708] }[710,711] ;[711,712] function[714,722] name[723,734] ([734,735] )[735,736] {[737,738] name[741,748] .[748,749] name[749,752] ([752,753] string[753,763|754,762]="original" )[763,764] ;[764,765] }[767,768] const[770,775] name[776,787] =[788,789] {[790,791] name[794,805] ,[805,806] name[809,812] name[813,818] ([818,819] )[819,820] {[821,822] return[826,832] string[833,855|834,854]="replacement receiver" ;[855,856] }[859,860] }[862,863] ;[863,864] name[866,877] .[877,878] name[878,889] ([889,890] )[890,891] ;[891,892] }[893,894] )[894,895] ([895,896] )[896,897] ;[897,898] end=899
```

## parses: tree

```
Program[0,899] sourceType="module"
  body[0]: ExpressionStatement[0,261]
    expression: CallExpression[0,260]
      callee: FunctionExpression[1,257]
        body: BlockStatement[13,257]
          body[0]: FunctionDeclaration[16,131] async
            id: Identifier[31,37] name="report"
            params: ObjectPattern[38,47]
              properties: Property[40,45] shorthand kind="init"
                key: Identifier[40,45] name="value"
                value: Identifier[40,45] name="value"
            body: BlockStatement[49,131]
              body: TryStatement[53,128]
                block: BlockStatement[57,85]
                  body: ExpressionStatement[62,81]
                    expression: CallExpression[62,80]
                      callee: MemberExpression[62,73]
                        object: Identifier[62,69] name="console"
                        property: Identifier[70,73] name="log"
                      arguments: Identifier[74,79] name="value"
                handler: CatchClause[86,128]
                  param: Identifier[93,98] name="error"
                  body: BlockStatement[100,128]
                    body: ExpressionStatement[105,124]
                      expression: CallExpression[105,123]
                        callee: MemberExpression[105,116]
                          object: Identifier[105,112] name="console"
                          property: Identifier[113,116] name="log"
                        arguments: Identifier[117,122] name="error"
          body[1]: VariableDeclaration[133,224] kind="const"
            declarations: VariableDeclarator[139,223]
              id: Identifier[139,146] name="methods"
              init: ObjectExpression[149,223]
                properties[0]: Property[153,159] shorthand kind="init"
                  key: Identifier[153,159] name="report"
                  value: Identifier[153,159] name="report"
                properties[1]: Property[163,220] kind="get"
                  key: Identifier[167,173] name="unused"
                  value: FunctionExpression[173,220]
                    body: BlockStatement[176,220]
                      body: ThrowStatement[181,216]
                        argument: CallExpression[187,215]
                          callee: Identifier[187,192] name="Error"
                          arguments: Literal[193,214] value="getter must not run" raw="\"getter must not run\""
          body[2]: ExpressionStatement[226,255]
            expression: CallExpression[226,254]
              callee: MemberExpression[226,240]
                object: Identifier[226,233] name="methods"
                property: Identifier[234,240] name="report"
              arguments: ObjectExpression[241,253]
                properties: Property[243,251] kind="init"
                  key: Identifier[243,248] name="value"
                  value: Literal[250,251] value=1 raw="1"
  body[1]: ExpressionStatement[263,412]
    expression: CallExpression[263,411]
      callee: FunctionExpression[264,408]
        body: BlockStatement[276,408]
          body[0]: FunctionDeclaration[279,334]
            id: Identifier[288,300] name="readReceiver"
            body: BlockStatement[303,334]
              body: ExpressionStatement[307,331]
                expression: CallExpression[307,330]
                  callee: MemberExpression[307,318]
                    object: Identifier[307,314] name="console"
                    property: Identifier[315,318] name="log"
                  arguments: MemberExpression[319,329]
                    object: ThisExpression[319,323]
                    property: Identifier[324,329] name="value"
          body[1]: VariableDeclaration[336,380] kind="const"
            declarations: VariableDeclarator[342,379]
              id: Identifier[342,350] name="receiver"
              init: ObjectExpression[353,379]
                properties[0]: Property[355,367] shorthand kind="init"
                  key: Identifier[355,367] name="readReceiver"
                  value: Identifier[355,367] name="readReceiver"
                properties[1]: Property[369,377] kind="init"
                  key: Identifier[369,374] name="value"
                  value: Literal[376,377] value=2 raw="2"
          body[2]: ExpressionStatement[382,406]
            expression: CallExpression[382,405]
              callee: MemberExpression[382,403]
                object: Identifier[382,390] name="receiver"
                property: Identifier[391,403] name="readReceiver"
  body[2]: ExpressionStatement[414,636]
    expression: CallExpression[414,635]
      callee: FunctionExpression[415,632]
        body: BlockStatement[427,632]
          body[0]: FunctionDeclaration[430,477]
            id: Identifier[439,445] name="invoke"
            body: BlockStatement[448,477]
              body: ExpressionStatement[452,474]
                expression: CallExpression[452,473]
                  callee: MemberExpression[452,463]
                    object: Identifier[452,459] name="console"
                    property: Identifier[460,463] name="log"
                  arguments: Literal[464,472] value="called" raw="\"called\""
          body[1]: VariableDeclaration[479,566] kind="const"
            declarations: VariableDeclarator[485,565]
              id: Identifier[485,499] name="outsideMethods"
              init: ObjectExpression[502,565]
                properties[0]: Property[506,512] shorthand kind="init"
                  key: Identifier[506,512] name="invoke"
                  value: Identifier[506,512] name="invoke"
                properties[1]: Property[516,562] kind="get"
                  key: Identifier[520,527] name="invoked"
                  value: FunctionExpression[527,562]
                    body: BlockStatement[530,562]
                      body: ExpressionStatement[535,558]
                        expression: CallExpression[535,557]
                          callee: MemberExpression[535,546]
                            object: Identifier[535,542] name="console"
                            property: Identifier[543,546] name="log"
                          arguments: Literal[547,556] value="escaped" raw="\"escaped\""
          body[2]: ExpressionStatement[568,592]
            expression: CallExpression[568,591]
              callee: MemberExpression[568,589]
                object: Identifier[568,582] name="outsideMethods"
                property: Identifier[583,589] name="invoke"
          body[3]: ExpressionStatement[594,630]
            expression: CallExpression[594,629]
              callee: MemberExpression[594,605]
                object: Identifier[594,601] name="console"
                property: Identifier[602,605] name="log"
              arguments: MemberExpression[606,628]
                object: Identifier[606,620] name="outsideMethods"
                property: Identifier[621,628] name="invoked"
  body[3]: ExpressionStatement[638,898]
    expression: CallExpression[638,897]
      callee: FunctionExpression[639,894]
        body: BlockStatement[651,894]
          body[0]: ExpressionStatement[654,712]
            expression: AssignmentExpression[654,711] operator="="
              left: Identifier[654,665] name="replaceable"
              right: FunctionExpression[668,711]
                body: BlockStatement[680,711]
                  body: ExpressionStatement[684,708]
                    expression: CallExpression[684,707]
                      callee: MemberExpression[684,695]
                        object: Identifier[684,691] name="console"
                        property: Identifier[692,695] name="log"
                      arguments: MemberExpression[696,706]
                        object: ThisExpression[696,700]
                        property: Identifier[701,706] name="value"
          body[1]: FunctionDeclaration[714,768]
            id: Identifier[723,734] name="replaceable"
            body: BlockStatement[737,768]
              body: ExpressionStatement[741,765]
                expression: CallExpression[741,764]
                  callee: MemberExpression[741,752]
                    object: Identifier[741,748] name="console"
                    property: Identifier[749,752] name="log"
                  arguments: Literal[753,763] value="original" raw="\"original\""
          body[2]: VariableDeclaration[770,864] kind="const"
            declarations: VariableDeclarator[776,863]
              id: Identifier[776,787] name="replacement"
              init: ObjectExpression[790,863]
                properties[0]: Property[794,805] shorthand kind="init"
                  key: Identifier[794,805] name="replaceable"
                  value: Identifier[794,805] name="replaceable"
                properties[1]: Property[809,860] kind="get"
                  key: Identifier[813,818] name="value"
                  value: FunctionExpression[818,860]
                    body: BlockStatement[821,860]
                      body: ReturnStatement[826,856]
                        argument: Literal[833,855] value="replacement receiver" raw="\"replacement receiver\""
          body[3]: ExpressionStatement[866,892]
            expression: CallExpression[866,891]
              callee: MemberExpression[866,889]
                object: Identifier[866,877] name="replacement"
                property: Identifier[878,889] name="replaceable"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    async function report({ value }) {
      try {
        console.log(value);
      } catch (error) {
        console.log(error);
      }
    }
    const methods = {
      report: report,
      get unused() {
        throw Error("getter must not run");
      },
    };
    methods.report({ value: 1 });
  }
)();

(
  function () {
    function readReceiver() {
      console.log(this.value);
    }
    const receiver = { readReceiver: readReceiver, value: 2 };
    receiver.readReceiver();
  }
)();

(
  function () {
    function invoke() {
      console.log("called");
    }
    const outsideMethods = {
      invoke: invoke,
      get invoked() {
        console.log("escaped");
      },
    };
    outsideMethods.invoke();
    console.log(outsideMethods.invoked);
  }
)();

(
  function () {
    replaceable = function () {
      console.log(this.value);
    };
    function replaceable() {
      console.log("original");
    }
    const replacement = {
      replaceable: replaceable,
      get value() {
        return "replacement receiver";
      },
    };
    replacement.replaceable();
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){async function report({value}){try{console.log(value)}catch(error){console.log(error)}}const methods={report:report,get unused(){throw Error("getter must not run")}};methods.report({value:1})})();(function(){function readReceiver(){console.log(this.value)}const receiver={readReceiver:readReceiver,value:2};receiver.readReceiver()})();(function(){function invoke(){console.log("called")}const outsideMethods={invoke:invoke,get invoked(){console.log("escaped")}};outsideMethods.invoke();console.log(outsideMethods.invoked)})();(function(){replaceable=function(){console.log(this.value)};function replaceable(){console.log("original")}const replacement={replaceable:replaceable,get value(){return"replacement receiver"}};replacement.replaceable()})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
!async function({value}){try{console.log(value)}catch(error){console.log(error)}}({value:1});({readReceiver:function(){console.log(this.value)},value:2}).readReceiver();{let outsideMethods={invoke:function(){console.log("called")},get invoked(){console.log("escaped")}};outsideMethods.invoke(),console.log(outsideMethods.invoked)}!function(){replaceable=function(){console.log(this.value)};function replaceable(){console.log("original")}({replaceable:replaceable,get value(){return"replacement receiver"}}).replaceable()}();
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
!async function({value:e}){try{console.log(e)}catch(e){console.log(e)}}({value:1});({readReceiver:function(){console.log(this.value)},value:2}).readReceiver();{let e={invoke:function(){console.log("called")},get invoked(){console.log("escaped")}};e.invoke(),console.log(e.invoked)}!function(){e=function(){console.log(this.value)};function e(){console.log("original")}({replaceable:e,get value(){return"replacement receiver"}}).replaceable()}();
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
!async function({value}){try{console.log(value)}catch(error){console.log(error)}}({value:1});({readReceiver:function(){console.log(this.value)},value:2}).readReceiver();{let outsideMethods={invoke:function(){console.log("called")},get invoked(){console.log("escaped")}};outsideMethods.invoke(),console.log(outsideMethods.invoked)}replaceable=function(){console.log(this.value)};function replaceable(){console.log("original")}({replaceable:replaceable,get value(){return"replacement receiver"}}).replaceable();
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"toplevel":true}}: code

```
!async function({value:e}){try{console.log(e)}catch(e){console.log(e)}}({value:1});({readReceiver:function(){console.log(this.value)},value:2}).readReceiver();{let e={invoke:function(){console.log("called")},get invoked(){console.log("escaped")}};e.invoke(),console.log(e.invoked)}e=function(){console.log(this.value)};function e(){console.log("original")}({replaceable:e,get value(){return"replacement receiver"}}).replaceable();
```

## prints {"mode":"copy"}: code

```
(function () {
	async function report({ value }) {
		try {
			console.log(value);
		} catch (error) {
			console.log(error);
		}
	}
	const methods = {
		report,
		get unused() {
			throw Error("getter must not run");
		}
	};
	methods.report({ value: 1 });
})();

(function () {
	function readReceiver() {
		console.log(this.value);
	}
	const receiver = { readReceiver, value: 2 };
	receiver.readReceiver();
})();

(function () {
	function invoke() {
		console.log("called");
	}
	const outsideMethods = {
		invoke,
		get invoked() {
			console.log("escaped");
		}
	};
	outsideMethods.invoke();
	console.log(outsideMethods.invoked);
})();

(function () {
	replaceable = function () {
		console.log(this.value);
	};
	function replaceable() {
		console.log("original");
	}
	const replacement = {
		replaceable,
		get value() {
			return "replacement receiver";
		}
	};
	replacement.replaceable();
})();

```
