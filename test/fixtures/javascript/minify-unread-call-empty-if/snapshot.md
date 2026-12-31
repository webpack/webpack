## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] var[16,19] name[20,23] =[24,25] [[26,27] ][27,28] ;[28,29] function[31,39] name[40,48] ([48,49] name[49,53] ,[53,54] name[55,60] )[60,61] {[62,63] if[66,68] ([69,70] name[70,75] .[75,76] name[76,84] ==/!=/===/!==[85,88] true[89,93] )[93,94] ;[94,95] }[97,98] function[100,108] name[109,120] ([120,121] name[121,126] )[126,127] {[128,129] if[132,134] ([135,136] name[136,141] .[141,142] name[142,150] ==/!=/===/!==[151,154] true[155,159] )[159,160] ;[160,161] name[164,167] .[167,168] name[168,172] ([172,173] string[173,178|174,177]="ran" )[178,179] ;[179,180] }[182,183] function[185,193] name[194,206] ([206,207] name[207,212] )[212,213] {[214,215] if[218,220] ([221,222] name[222,227] .[227,228] name[228,232] )[232,233] return[234,240] ;[240,241] if[244,246] ([247,248] name[248,253] .[253,254] name[254,262] ==/!=/===/!==[263,266] true[267,271] )[271,272] ;[272,273] name[276,279] .[279,280] name[280,284] ([284,285] string[285,292|286,291]="after" )[292,293] ;[293,294] }[296,297] function[299,307] name[308,313] ([313,314] name[314,318] ,[318,319] name[320,325] ,[325,326] name[327,331] )[331,332] {[333,334] switch[337,343] ([344,345] name[345,349] )[349,350] {[351,352] case[356,360] num[361,363] :[363,364] name[369,377] ([377,378] name[378,382] ,[382,383] name[384,389] )[389,390] ;[390,391] break[396,401] ;[401,402] case[406,410] num[411,412] :[412,413] name[418,421] .[421,422] name[422,426] ([426,427] string[427,432|428,431]="one" )[432,433] ;[433,434] }[437,438] name[441,452] ([452,453] name[453,458] )[458,459] ;[459,460] name[463,475] ([475,476] name[476,481] )[481,482] ;[482,483] return[486,492] name[493,496] .[496,497] name[497,501] ([501,502] )[502,503] ;[503,504] }[506,507] name[509,516] .[516,517] name[517,520] ([520,521] name[524,529] ([529,530] string[530,533|531,532]="a" ,[533,534] {[535,536] name[537,545] :[545,546] true[547,551] }[552,553] ,[553,554] num[555,557] )[557,558] ,[558,559] name[562,567] ([567,568] string[568,571|569,570]="b" ,[571,572] {[573,574] name[575,579] :[579,580] true[581,585] }[586,587] ,[587,588] num[589,590] )[590,591] )[593,594] ;[594,595] }[596,597] )[597,598] ([598,599] )[599,600] ;[600,601] end=602
```

## parses: tree

```
Program[0,602] sourceType="module"
  body: ExpressionStatement[0,601]
    expression: CallExpression[0,600]
      callee: FunctionExpression[1,597]
        body: BlockStatement[13,597]
          body[0]: VariableDeclaration[16,29] kind="var"
            declarations: VariableDeclarator[20,28]
              id: Identifier[20,23] name="log"
              init: ArrayExpression[26,28]
          body[1]: FunctionDeclaration[31,98]
            id: Identifier[40,48] name="warnOnly"
            params[0]: Identifier[49,53] name="type"
            params[1]: Identifier[55,60] name="props"
            body: BlockStatement[62,98]
              body: IfStatement[66,95]
                test: BinaryExpression[70,93] operator="!=="
                  left: MemberExpression[70,84]
                    object: Identifier[70,75] name="props"
                    property: Identifier[76,84] name="suppress"
                  right: Literal[89,93] value=true raw="true"
                consequent: EmptyStatement[94,95]
          body[2]: FunctionDeclaration[100,183]
            id: Identifier[109,120] name="warnThenRun"
            params: Identifier[121,126] name="props"
            body: BlockStatement[128,183]
              body[0]: IfStatement[132,161]
                test: BinaryExpression[136,159] operator="!=="
                  left: MemberExpression[136,150]
                    object: Identifier[136,141] name="props"
                    property: Identifier[142,150] name="suppress"
                  right: Literal[155,159] value=true raw="true"
                consequent: EmptyStatement[160,161]
              body[1]: ExpressionStatement[164,180]
                expression: CallExpression[164,179]
                  callee: MemberExpression[164,172]
                    object: Identifier[164,167] name="log"
                    property: Identifier[168,172] name="push"
                  arguments: Literal[173,178] value="ran" raw="\"ran\""
          body[3]: FunctionDeclaration[185,297]
            id: Identifier[194,206] name="exitThenWarn"
            params: Identifier[207,212] name="props"
            body: BlockStatement[214,297]
              body[0]: IfStatement[218,241]
                test: MemberExpression[222,232]
                  object: Identifier[222,227] name="props"
                  property: Identifier[228,232] name="skip"
                consequent: ReturnStatement[234,241]
              body[1]: IfStatement[244,273]
                test: BinaryExpression[248,271] operator="!=="
                  left: MemberExpression[248,262]
                    object: Identifier[248,253] name="props"
                    property: Identifier[254,262] name="suppress"
                  right: Literal[267,271] value=true raw="true"
                consequent: EmptyStatement[272,273]
              body[2]: ExpressionStatement[276,294]
                expression: CallExpression[276,293]
                  callee: MemberExpression[276,284]
                    object: Identifier[276,279] name="log"
                    property: Identifier[280,284] name="push"
                  arguments: Literal[285,292] value="after" raw="\"after\""
          body[4]: FunctionDeclaration[299,507]
            id: Identifier[308,313] name="check"
            params[0]: Identifier[314,318] name="type"
            params[1]: Identifier[320,325] name="props"
            params[2]: Identifier[327,331] name="kind"
            body: BlockStatement[333,507]
              body[0]: SwitchStatement[337,438]
                discriminant: Identifier[345,349] name="kind"
                cases[0]: SwitchCase[356,402]
                  test: Literal[361,363] value=13 raw="13"
                  consequent[0]: ExpressionStatement[369,391]
                    expression: CallExpression[369,390]
                      callee: Identifier[369,377] name="warnOnly"
                      arguments[0]: Identifier[378,382] name="type"
                      arguments[1]: Identifier[384,389] name="props"
                  consequent[1]: BreakStatement[396,402]
                cases[1]: SwitchCase[406,434]
                  test: Literal[411,412] value=1 raw="1"
                  consequent: ExpressionStatement[418,434]
                    expression: CallExpression[418,433]
                      callee: MemberExpression[418,426]
                        object: Identifier[418,421] name="log"
                        property: Identifier[422,426] name="push"
                      arguments: Literal[427,432] value="one" raw="\"one\""
              body[1]: ExpressionStatement[441,460]
                expression: CallExpression[441,459]
                  callee: Identifier[441,452] name="warnThenRun"
                  arguments: Identifier[453,458] name="props"
              body[2]: ExpressionStatement[463,483]
                expression: CallExpression[463,482]
                  callee: Identifier[463,475] name="exitThenWarn"
                  arguments: Identifier[476,481] name="props"
              body[3]: ReturnStatement[486,504]
                argument: CallExpression[493,503]
                  callee: MemberExpression[493,501]
                    object: Identifier[493,496] name="log"
                    property: Identifier[497,501] name="join"
          body[5]: ExpressionStatement[509,595]
            expression: CallExpression[509,594]
              callee: MemberExpression[509,520]
                object: Identifier[509,516] name="console"
                property: Identifier[517,520] name="log"
              arguments[0]: CallExpression[524,558]
                callee: Identifier[524,529] name="check"
                arguments[0]: Literal[530,533] value="a" raw="\"a\""
                arguments[1]: ObjectExpression[535,553]
                  properties: Property[537,551] kind="init"
                    key: Identifier[537,545] name="suppress"
                    value: Literal[547,551] value=true raw="true"
                arguments[2]: Literal[555,557] value=13 raw="13"
              arguments[1]: CallExpression[562,591]
                callee: Identifier[562,567] name="check"
                arguments[0]: Literal[568,571] value="b" raw="\"b\""
                arguments[1]: ObjectExpression[573,587]
                  properties: Property[575,585] kind="init"
                    key: Identifier[575,579] name="skip"
                    value: Literal[581,585] value=true raw="true"
                arguments[2]: Literal[589,590] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    var log = [];
    function warnOnly(type, props) {
      if (props.suppress !== true) ;
    }
    function warnThenRun(props) {
      if (props.suppress !== true) ;
      log.push("ran");
    }
    function exitThenWarn(props) {
      if (props.skip) return;
      if (props.suppress !== true) ;
      log.push("after");
    }
    function check(type, props, kind) {
      switch (kind) {
        case 13:
          warnOnly(type, props);
          break;
        case 1:
          log.push("one");
      }
      warnThenRun(props);
      exitThenWarn(props);
      return log.join();
    }
    console.log(
      check("a", { suppress: true }, 13),
      check("b", { skip: true }, 1)
    );
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){var log=[];function warnOnly(type,props){if(props.suppress!==true);}function warnThenRun(props){if(props.suppress!==true);log.push("ran")}function exitThenWarn(props){if(props.skip)return;if(props.suppress!==true);log.push("after")}function check(type,props,kind){switch(kind){case 13:warnOnly(type,props);break;case 1:log.push("one")}warnThenRun(props);exitThenWarn(props);return log.join()}console.log(check("a",{suppress:true},13),check("b",{skip:true},1))})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
!function(){var log=[];function check(type,props,kind){switch(kind){case 13:props.suppress;break;case 1:log.push("one")}return props.suppress,log.push("ran"),props.skip||(props.suppress,log.push("after")),log.join()}console.log(check(0,{suppress:!0},13),check(0,{skip:!0},1))}();
```

## prints {"mode":"copy"}: code

```
(function () {
	var log = [];
	function warnOnly(type, props) {
		if (props.suppress !== true);
	}
	function warnThenRun(props) {
		if (props.suppress !== true);
		log.push("ran");
	}
	function exitThenWarn(props) {
		if (props.skip) return;
		if (props.suppress !== true);
		log.push("after");
	}
	function check(type, props, kind) {
		switch (kind) {
			case 13:
				warnOnly(type, props);
				break;
			case 1:
				log.push("one");
		}
		warnThenRun(props);
		exitThenWarn(props);
		return log.join();
	}
	console.log(
		check("a", { suppress: true }, 13),
		check("b", { skip: true }, 1)
	);
})();

```
