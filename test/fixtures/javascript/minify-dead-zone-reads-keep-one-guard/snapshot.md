## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] function[16,24] name[25,32] ([32,33] name[33,36] )[36,37] {[38,39] try[42,45] {[46,47] return[51,57] name[58,61] ([61,62] )[62,63] ;[63,64] }[67,68] catch[69,74] ([75,76] name[76,81] )[81,82] {[83,84] return[88,94] name[95,100] .[100,101] name[101,105] ;[105,106] }[109,110] }[112,113] const[115,120] name[121,126] =[127,128] name[129,138] ([138,139] )[139,140] ;[140,141] name[143,150] .[150,151] name[151,154] ([154,155] name[158,165] ([165,166] name[166,170] )[170,171] ,[171,172] name[175,182] ([182,183] name[183,196] )[196,197] ,[197,198] name[201,208] ([208,209] name[209,222] )[222,223] ,[223,224] name[227,234] ([234,235] name[235,240] )[240,241] )[243,244] ;[244,245] const[247,252] name[253,259] =[260,261] {[262,263] name[264,269] :[269,270] string[271,280|272,279]="Revenue" ,[280,281] name[282,293] :[293,294] string[295,303|296,302]="review" }[304,305] ;[305,306] const[308,313] name[314,326] =[327,328] {[329,330] name[331,336] :[336,337] string[338,344|339,343]="Cost" ,[344,345] name[346,357] :[357,358] string[359,366|360,365]="draft" }[367,368] ;[368,369] const[371,376] name[377,389] =[390,391] {[392,393] name[394,399] :[399,400] string[401,409|402,408]="Profit" ,[409,410] name[411,422] :[422,423] string[424,431|425,430]="final" }[432,433] ;[433,434] const[436,441] name[442,453] =[454,455] {[456,457] name[458,463] :[463,464] string[465,471|466,470]="Loss" ,[471,472] name[473,484] :[484,485] string[486,492|487,491]="open" }[493,494] ;[494,495] function[497,505] name[506,510] ([510,511] )[511,512] {[513,514] return[517,523] [[524,525] name[525,531] .[531,532] name[532,537] ,[537,538] name[539,545] .[545,546] name[546,557] ,[557,558] name[559,565] .[565,566] name[566,577] ][577,578] ;[578,579] }[581,582] function[584,592] name[593,606] ([606,607] )[607,608] {[609,610] if[613,615] ([616,617] name[617,621] .[621,622] name[622,628] ([628,629] )[629,630] </>/<=/>=[631,632] num[633,634] )[634,635] name[636,648] .[648,649] name[649,654] ;[654,655] return[658,664] name[665,677] .[677,678] name[678,689] +/-[690,691] name[692,704] .[704,705] name[705,716] ;[716,717] }[719,720] function[722,730] name[731,744] ([744,745] )[745,746] {[747,748] name[751,763] .[763,764] name[764,769] ;[769,770] return[773,779] name[780,785] ([785,786] )[786,787] ;[787,788] function[791,799] name[800,805] ([805,806] )[806,807] {[808,809] return[813,819] name[820,832] .[832,833] name[833,844] ;[844,845] }[848,849] }[851,852] function[854,862] name[863,872] ([872,873] )[873,874] {[875,876] return[879,885] ([886,887] )[887,888] =>[889,891] [[892,893] name[897,908] .[908,909] name[909,914] ,[914,915] name[919,930] .[930,931] name[931,942] ,[942,943] name[947,958] .[958,959] name[959,970] ][973,974] ;[974,975] }[977,978] name[980,987] .[987,988] name[988,991] ([991,992] name[992,996] ([996,997] )[997,998] ,[998,999] name[1000,1013] ([1013,1014] )[1014,1015] ,[1015,1016] name[1017,1030] ([1030,1031] )[1031,1032] ,[1032,1033] name[1034,1039] ([1039,1040] )[1040,1041] )[1041,1042] ;[1042,1043] }[1044,1045] )[1045,1046] ([1046,1047] )[1047,1048] ;[1048,1049] end=1050
```

## parses: tree

```
Program[0,1050] sourceType="module"
  body: ExpressionStatement[0,1049]
    expression: CallExpression[0,1048]
      callee: FunctionExpression[1,1045]
        body: BlockStatement[13,1045]
          body[0]: FunctionDeclaration[16,113]
            id: Identifier[25,32] name="attempt"
            params: Identifier[33,36] name="run"
            body: BlockStatement[38,113]
              body: TryStatement[42,110]
                block: BlockStatement[46,68]
                  body: ReturnStatement[51,64]
                    argument: CallExpression[58,63]
                      callee: Identifier[58,61] name="run"
                handler: CatchClause[69,110]
                  param: Identifier[76,81] name="error"
                  body: BlockStatement[83,110]
                    body: ReturnStatement[88,106]
                      argument: MemberExpression[95,105]
                        object: Identifier[95,100] name="error"
                        property: Identifier[101,105] name="name"
          body[1]: VariableDeclaration[115,141] kind="const"
            declarations: VariableDeclarator[121,140]
              id: Identifier[121,126] name="arrow"
              init: CallExpression[129,140]
                callee: Identifier[129,138] name="makeArrow"
          body[2]: ExpressionStatement[143,245]
            expression: CallExpression[143,244]
              callee: MemberExpression[143,154]
                object: Identifier[143,150] name="console"
                property: Identifier[151,154] name="log"
              arguments[0]: CallExpression[158,171]
                callee: Identifier[158,165] name="attempt"
                arguments: Identifier[166,170] name="read"
              arguments[1]: CallExpression[175,197]
                callee: Identifier[175,182] name="attempt"
                arguments: Identifier[183,196] name="guardInBranch"
              arguments[2]: CallExpression[201,223]
                callee: Identifier[201,208] name="attempt"
                arguments: Identifier[209,222] name="guardInNested"
              arguments[3]: CallExpression[227,241]
                callee: Identifier[227,234] name="attempt"
                arguments: Identifier[235,240] name="arrow"
          body[3]: VariableDeclaration[247,306] kind="const"
            declarations: VariableDeclarator[253,305]
              id: Identifier[253,259] name="labels"
              init: ObjectExpression[262,305]
                properties[0]: Property[264,280] kind="init"
                  key: Identifier[264,269] name="title"
                  value: Literal[271,280] value="Revenue" raw="\"Revenue\""
                properties[1]: Property[282,303] kind="init"
                  key: Identifier[282,293] name="recordLabel"
                  value: Literal[295,303] value="review" raw="\"review\""
          body[4]: VariableDeclaration[308,369] kind="const"
            declarations: VariableDeclarator[314,368]
              id: Identifier[314,326] name="branchLabels"
              init: ObjectExpression[329,368]
                properties[0]: Property[331,344] kind="init"
                  key: Identifier[331,336] name="title"
                  value: Literal[338,344] value="Cost" raw="\"Cost\""
                properties[1]: Property[346,366] kind="init"
                  key: Identifier[346,357] name="recordLabel"
                  value: Literal[359,366] value="draft" raw="\"draft\""
          body[5]: VariableDeclaration[371,434] kind="const"
            declarations: VariableDeclarator[377,433]
              id: Identifier[377,389] name="nestedLabels"
              init: ObjectExpression[392,433]
                properties[0]: Property[394,409] kind="init"
                  key: Identifier[394,399] name="title"
                  value: Literal[401,409] value="Profit" raw="\"Profit\""
                properties[1]: Property[411,431] kind="init"
                  key: Identifier[411,422] name="recordLabel"
                  value: Literal[424,431] value="final" raw="\"final\""
          body[6]: VariableDeclaration[436,495] kind="const"
            declarations: VariableDeclarator[442,494]
              id: Identifier[442,453] name="arrowLabels"
              init: ObjectExpression[456,494]
                properties[0]: Property[458,471] kind="init"
                  key: Identifier[458,463] name="title"
                  value: Literal[465,471] value="Loss" raw="\"Loss\""
                properties[1]: Property[473,492] kind="init"
                  key: Identifier[473,484] name="recordLabel"
                  value: Literal[486,492] value="open" raw="\"open\""
          body[7]: FunctionDeclaration[497,582]
            id: Identifier[506,510] name="read"
            body: BlockStatement[513,582]
              body: ReturnStatement[517,579]
                argument: ArrayExpression[524,578]
                  elements[0]: MemberExpression[525,537]
                    object: Identifier[525,531] name="labels"
                    property: Identifier[532,537] name="title"
                  elements[1]: MemberExpression[539,557]
                    object: Identifier[539,545] name="labels"
                    property: Identifier[546,557] name="recordLabel"
                  elements[2]: MemberExpression[559,577]
                    object: Identifier[559,565] name="labels"
                    property: Identifier[566,577] name="recordLabel"
          body[8]: FunctionDeclaration[584,720]
            id: Identifier[593,606] name="guardInBranch"
            body: BlockStatement[609,720]
              body[0]: IfStatement[613,655]
                test: BinaryExpression[617,634] operator=">"
                  left: CallExpression[617,630]
                    callee: MemberExpression[617,628]
                      object: Identifier[617,621] name="Math"
                      property: Identifier[622,628] name="random"
                  right: Literal[633,634] value=2 raw="2"
                consequent: ExpressionStatement[636,655]
                  expression: MemberExpression[636,654]
                    object: Identifier[636,648] name="branchLabels"
                    property: Identifier[649,654] name="title"
              body[1]: ReturnStatement[658,717]
                argument: BinaryExpression[665,716] operator="+"
                  left: MemberExpression[665,689]
                    object: Identifier[665,677] name="branchLabels"
                    property: Identifier[678,689] name="recordLabel"
                  right: MemberExpression[692,716]
                    object: Identifier[692,704] name="branchLabels"
                    property: Identifier[705,716] name="recordLabel"
          body[9]: FunctionDeclaration[722,852]
            id: Identifier[731,744] name="guardInNested"
            body: BlockStatement[747,852]
              body[0]: ExpressionStatement[751,770]
                expression: MemberExpression[751,769]
                  object: Identifier[751,763] name="nestedLabels"
                  property: Identifier[764,769] name="title"
              body[1]: ReturnStatement[773,788]
                argument: CallExpression[780,787]
                  callee: Identifier[780,785] name="inner"
              body[2]: FunctionDeclaration[791,849]
                id: Identifier[800,805] name="inner"
                body: BlockStatement[808,849]
                  body: ReturnStatement[813,845]
                    argument: MemberExpression[820,844]
                      object: Identifier[820,832] name="nestedLabels"
                      property: Identifier[833,844] name="recordLabel"
          body[10]: FunctionDeclaration[854,978]
            id: Identifier[863,872] name="makeArrow"
            body: BlockStatement[875,978]
              body: ReturnStatement[879,975]
                argument: ArrowFunctionExpression[886,974] expression
                  body: ArrayExpression[892,974]
                    elements[0]: MemberExpression[897,914]
                      object: Identifier[897,908] name="arrowLabels"
                      property: Identifier[909,914] name="title"
                    elements[1]: MemberExpression[919,942]
                      object: Identifier[919,930] name="arrowLabels"
                      property: Identifier[931,942] name="recordLabel"
                    elements[2]: MemberExpression[947,970]
                      object: Identifier[947,958] name="arrowLabels"
                      property: Identifier[959,970] name="recordLabel"
          body[11]: ExpressionStatement[980,1043]
            expression: CallExpression[980,1042]
              callee: MemberExpression[980,991]
                object: Identifier[980,987] name="console"
                property: Identifier[988,991] name="log"
              arguments[0]: CallExpression[992,998]
                callee: Identifier[992,996] name="read"
              arguments[1]: CallExpression[1000,1015]
                callee: Identifier[1000,1013] name="guardInBranch"
              arguments[2]: CallExpression[1017,1032]
                callee: Identifier[1017,1030] name="guardInNested"
              arguments[3]: CallExpression[1034,1041]
                callee: Identifier[1034,1039] name="arrow"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    function attempt(run) {
      try {
        return run();
      } catch (error) {
        return error.name;
      }
    }
    const arrow = makeArrow();
    console.log(
      attempt(read),
      attempt(guardInBranch),
      attempt(guardInNested),
      attempt(arrow)
    );
    const labels = { title: "Revenue", recordLabel: "review" };
    const branchLabels = { title: "Cost", recordLabel: "draft" };
    const nestedLabels = { title: "Profit", recordLabel: "final" };
    const arrowLabels = { title: "Loss", recordLabel: "open" };
    function read() {
      return [labels.title, labels.recordLabel, labels.recordLabel];
    }
    function guardInBranch() {
      if (Math.random() > 2) branchLabels.title;
      return branchLabels.recordLabel + branchLabels.recordLabel;
    }
    function guardInNested() {
      nestedLabels.title;
      return inner();
      function inner() {
        return nestedLabels.recordLabel;
      }
    }
    function makeArrow() {
      return () => [
        arrowLabels.title,
        arrowLabels.recordLabel,
        arrowLabels.recordLabel
      ];
    }
    console.log(read(), guardInBranch(), guardInNested(), arrow());
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){function attempt(run){try{return run()}catch(error){return error.name}}const arrow=makeArrow();console.log(attempt(read),attempt(guardInBranch),attempt(guardInNested),attempt(arrow));const labels={title:"Revenue",recordLabel:"review"};const branchLabels={title:"Cost",recordLabel:"draft"};const nestedLabels={title:"Profit",recordLabel:"final"};const arrowLabels={title:"Loss",recordLabel:"open"};function read(){return[labels.title,labels.recordLabel,labels.recordLabel]}function guardInBranch(){if(Math.random()>2)branchLabels.title;return branchLabels.recordLabel+branchLabels.recordLabel}function guardInNested(){nestedLabels.title;return inner();function inner(){return nestedLabels.recordLabel}}function makeArrow(){return()=>[arrowLabels.title,arrowLabels.recordLabel,arrowLabels.recordLabel]}console.log(read(),guardInBranch(),guardInNested(),arrow())})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
!function(){function attempt(run){try{return run()}catch(error){return error.name}}let arrow=()=>[arrowLabels.title,"open","open"];console.log(attempt(read),attempt(guardInBranch),attempt(guardInNested),attempt(arrow));let labels={title:"Revenue",recordLabel:"review"},branchLabels={title:"Cost",recordLabel:"draft"},nestedLabels={title:"Profit",recordLabel:"final"},arrowLabels={title:"Loss",recordLabel:"open"};function read(){return[labels.title,"review","review"]}function guardInBranch(){return Math.random()>2&&branchLabels.title,branchLabels.recordLabel+branchLabels.recordLabel}function guardInNested(){return nestedLabels.title,nestedLabels.recordLabel}console.log(read(),guardInBranch(),guardInNested(),arrow())}();
```

## prints {"mode":"copy"}: code

```
(function () {
	function attempt(run) {
		try {
			return run();
		} catch (error) {
			return error.name;
		}
	}
	const arrow = makeArrow();
	console.log(
		attempt(read),
		attempt(guardInBranch),
		attempt(guardInNested),
		attempt(arrow)
	);
	const labels = { title: "Revenue", recordLabel: "review" };
	const branchLabels = { title: "Cost", recordLabel: "draft" };
	const nestedLabels = { title: "Profit", recordLabel: "final" };
	const arrowLabels = { title: "Loss", recordLabel: "open" };
	function read() {
		return [labels.title, labels.recordLabel, labels.recordLabel];
	}
	function guardInBranch() {
		if (Math.random() > 2) branchLabels.title;
		return branchLabels.recordLabel + branchLabels.recordLabel;
	}
	function guardInNested() {
		nestedLabels.title;
		return inner();
		function inner() {
			return nestedLabels.recordLabel;
		}
	}
	function makeArrow() {
		return () => [
			arrowLabels.title,
			arrowLabels.recordLabel,
			arrowLabels.recordLabel
		];
	}
	console.log(read(), guardInBranch(), guardInNested(), arrow());
})();

```
