## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] function[16,24] name[25,26] ([26,27] )[27,28] {[29,30] name[33,40] .[40,41] name[41,44] ([44,45] this[45,49] .[49,50] name[50,51] )[51,52] ;[52,53] }[55,56] ([58,59] function[59,67] ([68,69] )[69,70] {[71,72] var[75,78] name[79,80] =[81,82] {[83,84] name[85,86] :[86,87] string[88,94|89,93]="PASS" ,[94,95] name[96,97] :[97,98] name[99,100] }[101,102] ;[102,103] name[106,107] .[107,108] name[108,109] ([109,110] )[110,111] ;[111,112] }[114,115] )[115,116] ([116,117] )[117,118] ;[118,119] }[120,121] )[121,122] ([122,123] )[123,124] ;[124,125] ([126,127] function[127,135] ([136,137] )[137,138] {[139,140] var[142,145] name[146,147] =[148,149] function[150,158] ([159,160] )[160,161] {[162,163] return[166,172] num[173,174] ;[174,175] }[177,178] ;[178,179] ([181,182] function[182,190] ([191,192] )[192,193] {[194,195] name[198,205] .[205,206] name[206,209] ([209,210] [[210,211] name[211,212] ][212,213] [[213,214] num[214,215] ][215,216] ([216,217] )[217,218] )[218,219] ;[219,220] }[222,223] )[223,224] ([224,225] )[225,226] ;[226,227] }[228,229] )[229,230] ([230,231] )[231,232] ;[232,233] var[234,237] name[238,242] =[243,244] [[245,246] ][246,247] ;[247,248] ([249,250] function[250,258] ([259,260] )[260,261] {[262,263] function[265,273] name[274,275] ([275,276] )[276,277] {[278,279] }[279,280] ([282,283] function[283,291] name[292,297] ([297,298] )[298,299] {[300,301] name[304,308] .[308,309] name[309,313] ([313,314] name[314,315] )[315,316] ;[316,317] if[320,322] ([323,324] name[324,328] .[328,329] name[329,335] </>/<=/>=[336,337] num[338,339] )[339,340] name[341,346] ([346,347] )[347,348] ;[348,349] }[351,352] )[352,353] ([353,354] )[354,355] ;[355,356] ([358,359] function[359,367] ([368,369] )[369,370] {[371,372] name[375,379] .[379,380] name[380,384] ([384,385] name[385,386] )[386,387] ;[387,388] if[391,393] ([394,395] name[395,399] .[399,400] name[400,406] </>/<=/>=[407,408] num[409,410] )[410,411] name[412,421] .[421,422] name[422,428] ([428,429] )[429,430] ;[430,431] }[433,434] )[434,435] ([435,436] )[436,437] ;[437,438] for[440,443] ([444,445] var[445,448] name[449,450] =[451,452] num[453,454] ;[454,455] name[456,457] </>/<=/>=[458,459] num[460,461] ;[461,462] name[463,464] ++/--[464,466] )[466,467] {[468,469] ([472,473] function[473,481] ([482,483] )[483,484] {[485,486] name[490,494] .[494,495] name[495,499] ([499,500] name[500,501] )[501,502] ;[502,503] }[506,507] )[507,508] ([508,509] )[509,510] ;[510,511] }[513,514] name[516,523] .[523,524] name[524,527] ([527,528] name[528,532] .[532,533] name[533,539] ,[539,540] name[541,545] [[545,546] num[546,547] ][547,548] ==/!=/===/!==[549,552] name[553,557] [[557,558] num[558,559] ][559,560] )[560,561] ;[561,562] }[563,564] )[564,565] ([565,566] )[566,567] ;[567,568] end=569
```

## parses: tree

```
Program[0,569] sourceType="module"
  body[0]: ExpressionStatement[0,125]
    expression: CallExpression[0,124]
      callee: FunctionExpression[1,121]
        body: BlockStatement[13,121]
          body[0]: FunctionDeclaration[16,56]
            id: Identifier[25,26] name="f"
            body: BlockStatement[29,56]
              body: ExpressionStatement[33,53]
                expression: CallExpression[33,52]
                  callee: MemberExpression[33,44]
                    object: Identifier[33,40] name="console"
                    property: Identifier[41,44] name="log"
                  arguments: MemberExpression[45,51]
                    object: ThisExpression[45,49]
                    property: Identifier[50,51] name="p"
          body[1]: ExpressionStatement[58,119]
            expression: CallExpression[58,118]
              callee: FunctionExpression[59,115]
                body: BlockStatement[71,115]
                  body[0]: VariableDeclaration[75,103] kind="var"
                    declarations: VariableDeclarator[79,102]
                      id: Identifier[79,80] name="o"
                      init: ObjectExpression[83,102]
                        properties[0]: Property[85,94] kind="init"
                          key: Identifier[85,86] name="p"
                          value: Literal[88,94] value="PASS" raw="\"PASS\""
                        properties[1]: Property[96,100] kind="init"
                          key: Identifier[96,97] name="f"
                          value: Identifier[99,100] name="f"
                  body[1]: ExpressionStatement[106,112]
                    expression: CallExpression[106,111]
                      callee: MemberExpression[106,109]
                        object: Identifier[106,107] name="o"
                        property: Identifier[108,109] name="f"
  body[1]: ExpressionStatement[126,233]
    expression: CallExpression[126,232]
      callee: FunctionExpression[127,229]
        body: BlockStatement[139,229]
          body[0]: VariableDeclaration[142,179] kind="var"
            declarations: VariableDeclarator[146,178]
              id: Identifier[146,147] name="g"
              init: FunctionExpression[150,178]
                body: BlockStatement[162,178]
                  body: ReturnStatement[166,175]
                    argument: Literal[173,174] value=1 raw="1"
          body[1]: ExpressionStatement[181,227]
            expression: CallExpression[181,226]
              callee: FunctionExpression[182,223]
                body: BlockStatement[194,223]
                  body: ExpressionStatement[198,220]
                    expression: CallExpression[198,219]
                      callee: MemberExpression[198,209]
                        object: Identifier[198,205] name="console"
                        property: Identifier[206,209] name="log"
                      arguments: CallExpression[210,218]
                        callee: MemberExpression[210,216] computed
                          object: ArrayExpression[210,213]
                            elements: Identifier[211,212] name="g"
                          property: Literal[214,215] value=0 raw="0"
  body[2]: VariableDeclaration[234,248] kind="var"
    declarations: VariableDeclarator[238,247]
      id: Identifier[238,242] name="seen"
      init: ArrayExpression[245,247]
  body[3]: ExpressionStatement[249,568]
    expression: CallExpression[249,567]
      callee: FunctionExpression[250,564]
        body: BlockStatement[262,564]
          body[0]: FunctionDeclaration[265,280]
            id: Identifier[274,275] name="h"
            body: BlockStatement[278,280]
          body[1]: ExpressionStatement[282,356]
            expression: CallExpression[282,355]
              callee: FunctionExpression[283,352]
                id: Identifier[292,297] name="again"
                body: BlockStatement[300,352]
                  body[0]: ExpressionStatement[304,317]
                    expression: CallExpression[304,316]
                      callee: MemberExpression[304,313]
                        object: Identifier[304,308] name="seen"
                        property: Identifier[309,313] name="push"
                      arguments: Identifier[314,315] name="h"
                  body[1]: IfStatement[320,349]
                    test: BinaryExpression[324,339] operator="<"
                      left: MemberExpression[324,335]
                        object: Identifier[324,328] name="seen"
                        property: Identifier[329,335] name="length"
                      right: Literal[338,339] value=2 raw="2"
                    consequent: ExpressionStatement[341,349]
                      expression: CallExpression[341,348]
                        callee: Identifier[341,346] name="again"
          body[2]: ExpressionStatement[358,438]
            expression: CallExpression[358,437]
              callee: FunctionExpression[359,434]
                body: BlockStatement[371,434]
                  body[0]: ExpressionStatement[375,388]
                    expression: CallExpression[375,387]
                      callee: MemberExpression[375,384]
                        object: Identifier[375,379] name="seen"
                        property: Identifier[380,384] name="push"
                      arguments: Identifier[385,386] name="h"
                  body[1]: IfStatement[391,431]
                    test: BinaryExpression[395,410] operator="<"
                      left: MemberExpression[395,406]
                        object: Identifier[395,399] name="seen"
                        property: Identifier[400,406] name="length"
                      right: Literal[409,410] value=4 raw="4"
                    consequent: ExpressionStatement[412,431]
                      expression: CallExpression[412,430]
                        callee: MemberExpression[412,428]
                          object: Identifier[412,421] name="arguments"
                          property: Identifier[422,428] name="callee"
          body[3]: ForStatement[440,514]
            init: VariableDeclaration[445,454] kind="var"
              declarations: VariableDeclarator[449,454]
                id: Identifier[449,450] name="i"
                init: Literal[453,454] value=0 raw="0"
            test: BinaryExpression[456,461] operator="<"
              left: Identifier[456,457] name="i"
              right: Literal[460,461] value=2 raw="2"
            update: UpdateExpression[463,466] operator="++"
              argument: Identifier[463,464] name="i"
            body: BlockStatement[468,514]
              body: ExpressionStatement[472,511]
                expression: CallExpression[472,510]
                  callee: FunctionExpression[473,507]
                    body: BlockStatement[485,507]
                      body: ExpressionStatement[490,503]
                        expression: CallExpression[490,502]
                          callee: MemberExpression[490,499]
                            object: Identifier[490,494] name="seen"
                            property: Identifier[495,499] name="push"
                          arguments: Identifier[500,501] name="h"
          body[4]: ExpressionStatement[516,562]
            expression: CallExpression[516,561]
              callee: MemberExpression[516,527]
                object: Identifier[516,523] name="console"
                property: Identifier[524,527] name="log"
              arguments[0]: MemberExpression[528,539]
                object: Identifier[528,532] name="seen"
                property: Identifier[533,539] name="length"
              arguments[1]: BinaryExpression[541,560] operator="==="
                left: MemberExpression[541,548] computed
                  object: Identifier[541,545] name="seen"
                  property: Literal[546,547] value=0 raw="0"
                right: MemberExpression[553,560] computed
                  object: Identifier[553,557] name="seen"
                  property: Literal[558,559] value=5 raw="5"
```

## prints {"mode":"beautify"}: code

```
(
  function() {
    function f() {
      console.log(this.p);
    }
    (
      function() {
        var o = { p: "PASS", f: f };
        o.f();
      }
    )();
  }
)();
(
  function() {
    var g =
      function() {
        return 1;
      };
    (
      function() {
        console.log([g][0]());
      }
    )();
  }
)();
var seen = [];
(
  function() {
    function h() {}
    (
      function again() {
        seen.push(h);
        if (seen.length < 2) again();
      }
    )();
    (
      function() {
        seen.push(h);
        if (seen.length < 4) arguments.callee();
      }
    )();
    for (var i = 0; i < 2; i++) {
      (
        function() {
          seen.push(h);
        }
      )();
    }
    console.log(seen.length, seen[0] === seen[5]);
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){function f(){console.log(this.p)}(function(){var o={p:"PASS",f:f};o.f()})()})();(function(){var g=function(){return 1};(function(){console.log([g][0]())})()})();var seen=[];(function(){function h(){}(function again(){seen.push(h);if(seen.length<2)again()})();(function(){seen.push(h);if(seen.length<4)arguments.callee()})();for(var i=0;i<2;i++){(function(){seen.push(h)})()}console.log(seen.length,seen[0]===seen[5])})();
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
({p:"PASS",f:function(){console.log(this.p)}}).f();console.log([function(){return 1}][0]());var seen=[];(function(){function h(){}(function again(){seen.push(h),seen.length<2&&again()})();(function(){seen.push(h),seen.length<4&&arguments.callee()})();for(var i=0;i<2;i++)seen.push(h);console.log(seen.length,seen[0]===seen[5])})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
({p:"PASS",f:function(){console.log(this.p)}}).f();console.log([function(){return 1}][0]());var seen=[];(function(){function h(){}(function again(){seen.push(h),seen.length<2&&again()})();(function(){seen.push(h),seen.length<4&&arguments.callee()})();for(var i=0;i<2;i++)seen.push(h);console.log(seen.length,seen[0]===seen[5])})();
```

## prints {"mode":"copy"}: code

```
(function () {
	function f() {
		console.log(this.p);
	}
	(function () {
		var o = { p: "PASS", f: f };
		o.f();
	})();
})();
(function () {
	var g = function () {
		return 1;
	};
	(function () {
		console.log([g][0]());
	})();
})();
var seen = [];
(function () {
	function h() {}
	(function again() {
		seen.push(h);
		if (seen.length < 2) again();
	})();
	(function () {
		seen.push(h);
		if (seen.length < 4) arguments.callee();
	})();
	for (var i = 0; i < 2; i++) {
		(function () {
			seen.push(h);
		})();
	}
	console.log(seen.length, seen[0] === seen[5]);
})();

```
