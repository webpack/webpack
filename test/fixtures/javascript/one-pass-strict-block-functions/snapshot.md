## tokenizes: tokens

```
comment[0,87|2,87|0,2]// ([88,89] function[89,97] ([98,99] )[99,100] {[101,102] string[104,116|105,115]="use strict" ;[116,117] if[119,121] ([122,123] name[123,127] )[127,128] {[129,130] function[133,141] name[142,145] ([145,146] )[146,147] {[148,149] name[153,160] .[160,161] name[161,164] ([164,165] string[165,171|166,170]="once" )[171,172] ;[172,173] }[176,177] name[180,183] ([183,184] )[184,185] ;[185,186] }[188,189] if[191,193] ([194,195] name[195,199] )[199,200] {[201,202] function[205,213] name[214,219] ([219,220] )[220,221] {[222,223] name[227,234] .[234,235] name[235,238] ([238,239] string[239,246|240,245]="inner" )[246,247] ;[247,248] }[251,252] function[255,263] name[264,269] ([269,270] )[270,271] {[272,273] name[277,282] ([282,283] )[283,284] ;[284,285] name[289,296] .[296,297] name[297,300] ([300,301] string[301,308|302,307]="outer" )[308,309] ;[309,310] }[313,314] name[317,322] ([322,323] )[323,324] ;[324,325] }[327,328] {[330,331] name[334,339] ([339,340] )[340,341] ;[341,342] function[345,353] name[354,359] ([359,360] )[360,361] {[362,363] name[367,374] .[374,375] name[375,378] ([378,379] string[379,401|380,400]="hoisted in its block" )[401,402] ;[402,403] }[406,407] }[409,410] for[412,415] ([416,417] var[417,420] name[421,422] =[423,424] num[425,426] ;[426,427] name[428,429] </>/<=/>=[430,431] num[432,433] ;[433,434] name[435,436] ++/--[436,438] )[438,439] {[440,441] function[444,452] name[453,457] ([457,458] )[458,459] {[460,461] name[465,472] .[472,473] name[473,476] ([476,477] string[477,483|478,482]="each" ,[483,484] name[485,486] )[486,487] ;[487,488] }[491,492] name[495,499] ([499,500] )[500,501] ;[501,502] }[504,505] try[507,510] {[511,512] {[515,516] name[520,525] ([525,526] )[526,527] ;[527,528] name[532,535] name[536,540] =[541,542] num[543,544] ;[544,545] function[549,557] name[558,563] ([563,564] )[564,565] {[566,567] name[572,579] .[579,580] name[580,583] ([583,584] name[584,588] )[588,589] ;[589,590] }[594,595] }[598,599] }[601,602] catch[603,608] ([609,610] name[610,615] )[615,616] {[617,618] name[621,628] .[628,629] name[629,632] ([632,633] name[633,638] .[638,639] name[639,643] )[643,644] ;[644,645] }[647,648] function[650,658] name[659,667] ([667,668] )[668,669] {[670,671] name[674,681] .[681,682] name[682,685] ([685,686] string[686,693|687,692]="outer" )[693,694] ;[694,695] }[697,698] {[700,701] function[704,712] name[713,721] ([721,722] )[722,723] {[724,725] name[729,736] .[736,737] name[737,740] ([740,741] string[741,748|742,747]="inner" )[748,749] ;[749,750] }[753,754] name[757,765] ([765,766] )[766,767] ;[767,768] }[770,771] name[773,781] ([781,782] )[782,783] ;[783,784] {[786,787] function[790,798] name[799,806] ([806,807] )[807,808] {[809,810] return[814,820] name[821,825] ([825,826] string[826,833|827,832]="1 + 1" )[833,834] ;[834,835] }[838,839] name[842,849] .[849,850] name[850,853] ([853,854] name[854,861] ([861,862] )[862,863] )[863,864] ;[864,865] }[867,868] }[869,870] )[870,871] ([871,872] )[872,873] ;[873,874] comment[875,937|877,937|875,877]// ([938,939] function[939,947] ([948,949] )[949,950] {[951,952] {[954,955] function[958,966] name[967,972] ([972,973] )[973,974] {[975,976] name[980,987] .[987,988] name[988,991] ([991,992] string[992,999|993,998]="annex" )[999,1000] ;[1000,1001] }[1004,1005] name[1008,1013] ([1013,1014] )[1014,1015] ;[1015,1016] }[1018,1019] name[1021,1028] .[1028,1029] name[1029,1032] ([1032,1033] typeof[1033,1039] name[1040,1045] )[1045,1046] ;[1046,1047] }[1048,1049] )[1049,1050] ([1050,1051] )[1051,1052] ;[1052,1053] end=1054
```

## parses: tree

```
Program[0,1054] sourceType="module"
  body[0]: ExpressionStatement[88,874]
    expression: CallExpression[88,873]
      callee: FunctionExpression[89,870]
        body: BlockStatement[101,870]
          body[0]: ExpressionStatement[104,117] directive="use strict"
            expression: Literal[104,116] value="use strict" raw="\"use strict\""
          body[1]: IfStatement[119,189]
            test: Identifier[123,127] name="Math"
            consequent: BlockStatement[129,189]
              body[0]: FunctionDeclaration[133,177]
                id: Identifier[142,145] name="log"
                body: BlockStatement[148,177]
                  body: ExpressionStatement[153,173]
                    expression: CallExpression[153,172]
                      callee: MemberExpression[153,164]
                        object: Identifier[153,160] name="console"
                        property: Identifier[161,164] name="log"
                      arguments: Literal[165,171] value="once" raw="\"once\""
              body[1]: ExpressionStatement[180,186]
                expression: CallExpression[180,185]
                  callee: Identifier[180,183] name="log"
          body[2]: IfStatement[191,328]
            test: Identifier[195,199] name="Math"
            consequent: BlockStatement[201,328]
              body[0]: FunctionDeclaration[205,252]
                id: Identifier[214,219] name="inner"
                body: BlockStatement[222,252]
                  body: ExpressionStatement[227,248]
                    expression: CallExpression[227,247]
                      callee: MemberExpression[227,238]
                        object: Identifier[227,234] name="console"
                        property: Identifier[235,238] name="log"
                      arguments: Literal[239,246] value="inner" raw="\"inner\""
              body[1]: FunctionDeclaration[255,314]
                id: Identifier[264,269] name="outer"
                body: BlockStatement[272,314]
                  body[0]: ExpressionStatement[277,285]
                    expression: CallExpression[277,284]
                      callee: Identifier[277,282] name="inner"
                  body[1]: ExpressionStatement[289,310]
                    expression: CallExpression[289,309]
                      callee: MemberExpression[289,300]
                        object: Identifier[289,296] name="console"
                        property: Identifier[297,300] name="log"
                      arguments: Literal[301,308] value="outer" raw="\"outer\""
              body[2]: ExpressionStatement[317,325]
                expression: CallExpression[317,324]
                  callee: Identifier[317,322] name="outer"
          body[3]: BlockStatement[330,410]
            body[0]: ExpressionStatement[334,342]
              expression: CallExpression[334,341]
                callee: Identifier[334,339] name="later"
            body[1]: FunctionDeclaration[345,407]
              id: Identifier[354,359] name="later"
              body: BlockStatement[362,407]
                body: ExpressionStatement[367,403]
                  expression: CallExpression[367,402]
                    callee: MemberExpression[367,378]
                      object: Identifier[367,374] name="console"
                      property: Identifier[375,378] name="log"
                    arguments: Literal[379,401] value="hoisted in its block" raw="\"hoisted in its block\""
          body[4]: ForStatement[412,505]
            init: VariableDeclaration[417,426] kind="var"
              declarations: VariableDeclarator[421,426]
                id: Identifier[421,422] name="i"
                init: Literal[425,426] value=0 raw="0"
            test: BinaryExpression[428,433] operator="<"
              left: Identifier[428,429] name="i"
              right: Literal[432,433] value=2 raw="2"
            update: UpdateExpression[435,438] operator="++"
              argument: Identifier[435,436] name="i"
            body: BlockStatement[440,505]
              body[0]: FunctionDeclaration[444,492]
                id: Identifier[453,457] name="each"
                body: BlockStatement[460,492]
                  body: ExpressionStatement[465,488]
                    expression: CallExpression[465,487]
                      callee: MemberExpression[465,476]
                        object: Identifier[465,472] name="console"
                        property: Identifier[473,476] name="log"
                      arguments[0]: Literal[477,483] value="each" raw="\"each\""
                      arguments[1]: Identifier[485,486] name="i"
              body[1]: ExpressionStatement[495,502]
                expression: CallExpression[495,501]
                  callee: Identifier[495,499] name="each"
          body[5]: TryStatement[507,648]
            block: BlockStatement[511,602]
              body: BlockStatement[515,599]
                body[0]: ExpressionStatement[520,528]
                  expression: CallExpression[520,527]
                    callee: Identifier[520,525] name="early"
                body[1]: VariableDeclaration[532,545] kind="let"
                  declarations: VariableDeclarator[536,544]
                    id: Identifier[536,540] name="zone"
                    init: Literal[543,544] value=1 raw="1"
                body[2]: FunctionDeclaration[549,595]
                  id: Identifier[558,563] name="early"
                  body: BlockStatement[566,595]
                    body: ExpressionStatement[572,590]
                      expression: CallExpression[572,589]
                        callee: MemberExpression[572,583]
                          object: Identifier[572,579] name="console"
                          property: Identifier[580,583] name="log"
                        arguments: Identifier[584,588] name="zone"
            handler: CatchClause[603,648]
              param: Identifier[610,615] name="error"
              body: BlockStatement[617,648]
                body: ExpressionStatement[621,645]
                  expression: CallExpression[621,644]
                    callee: MemberExpression[621,632]
                      object: Identifier[621,628] name="console"
                      property: Identifier[629,632] name="log"
                    arguments: MemberExpression[633,643]
                      object: Identifier[633,638] name="error"
                      property: Identifier[639,643] name="name"
          body[6]: FunctionDeclaration[650,698]
            id: Identifier[659,667] name="shadowed"
            body: BlockStatement[670,698]
              body: ExpressionStatement[674,695]
                expression: CallExpression[674,694]
                  callee: MemberExpression[674,685]
                    object: Identifier[674,681] name="console"
                    property: Identifier[682,685] name="log"
                  arguments: Literal[686,693] value="outer" raw="\"outer\""
          body[7]: BlockStatement[700,771]
            body[0]: FunctionDeclaration[704,754]
              id: Identifier[713,721] name="shadowed"
              body: BlockStatement[724,754]
                body: ExpressionStatement[729,750]
                  expression: CallExpression[729,749]
                    callee: MemberExpression[729,740]
                      object: Identifier[729,736] name="console"
                      property: Identifier[737,740] name="log"
                    arguments: Literal[741,748] value="inner" raw="\"inner\""
            body[1]: ExpressionStatement[757,768]
              expression: CallExpression[757,767]
                callee: Identifier[757,765] name="shadowed"
          body[8]: ExpressionStatement[773,784]
            expression: CallExpression[773,783]
              callee: Identifier[773,781] name="shadowed"
          body[9]: BlockStatement[786,868]
            body[0]: FunctionDeclaration[790,839]
              id: Identifier[799,806] name="viaEval"
              body: BlockStatement[809,839]
                body: ReturnStatement[814,835]
                  argument: CallExpression[821,834]
                    callee: Identifier[821,825] name="eval"
                    arguments: Literal[826,833] value="1 + 1" raw="\"1 + 1\""
            body[1]: ExpressionStatement[842,865]
              expression: CallExpression[842,864]
                callee: MemberExpression[842,853]
                  object: Identifier[842,849] name="console"
                  property: Identifier[850,853] name="log"
                arguments: CallExpression[854,863]
                  callee: Identifier[854,861] name="viaEval"
  body[1]: ExpressionStatement[938,1053]
    expression: CallExpression[938,1052]
      callee: FunctionExpression[939,1049]
        body: BlockStatement[951,1049]
          body[0]: BlockStatement[954,1019]
            body[0]: FunctionDeclaration[958,1005]
              id: Identifier[967,972] name="annex"
              body: BlockStatement[975,1005]
                body: ExpressionStatement[980,1001]
                  expression: CallExpression[980,1000]
                    callee: MemberExpression[980,991]
                      object: Identifier[980,987] name="console"
                      property: Identifier[988,991] name="log"
                    arguments: Literal[992,999] value="annex" raw="\"annex\""
            body[1]: ExpressionStatement[1008,1016]
              expression: CallExpression[1008,1015]
                callee: Identifier[1008,1013] name="annex"
          body[1]: ExpressionStatement[1021,1047]
            expression: CallExpression[1021,1046]
              callee: MemberExpression[1021,1032]
                object: Identifier[1021,1028] name="console"
                property: Identifier[1029,1032] name="log"
              arguments: UnaryExpression[1033,1045] prefix operator="typeof"
                argument: Identifier[1040,1045] name="annex"
```

## prints {"mode":"beautify"}: code

```
(
  function() {
    "use strict";
    if (Math) {
      function log() {
        console.log("once");
      }
      log();
    }
    if (Math) {
      function inner() {
        console.log("inner");
      }
      function outer() {
        inner();
        console.log("outer");
      }
      outer();
    }
    {
      later();
      function later() {
        console.log("hoisted in its block");
      }
    }
    for (var i = 0; i < 2; i++) {
      function each() {
        console.log("each", i);
      }
      each();
    }
    try {
      {
        early();
        let zone = 1;
        function early() {
          console.log(zone);
        }
      }
    } catch (error) {
      console.log(error.name);
    }
    function shadowed() {
      console.log("outer");
    }
    {
      function shadowed() {
        console.log("inner");
      }
      shadowed();
    }
    shadowed();
    {
      function viaEval() {
        return eval("1 + 1");
      }
      console.log(viaEval());
    }
  }
)();
(
  function() {
    {
      function annex() {
        console.log("annex");
      }
      annex();
    }
    console.log(typeof annex);
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){"use strict";if(Math){function log(){console.log("once")}log()}if(Math){function inner(){console.log("inner")}function outer(){inner();console.log("outer")}outer()}{later();function later(){console.log("hoisted in its block")}}for(var i=0;i<2;i++){function each(){console.log("each",i)}each()}try{{early();let zone=1;function early(){console.log(zone)}}}catch(error){console.log(error.name)}function shadowed(){console.log("outer")}{function shadowed(){console.log("inner")}shadowed()}shadowed();{function viaEval(){return eval("1 + 1")}console.log(viaEval())}})();(function(){{function annex(){console.log("annex")}annex()}console.log(typeof annex)})();
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
(function(){"use strict";Math&&console.log("once"),Math&&(console.log("inner"),console.log("outer")),console.log("hoisted in its block");for(var i=0;i<2;i++)console.log("each",i);try{{console.log(zone);let zone=1}}catch(error){console.log(error.name)}function shadowed(){console.log("outer")}console.log("inner"),shadowed();{function viaEval(){return eval("1 + 1")}console.log(viaEval())}})();(function(){{function annex(){console.log("annex")}annex()}console.log(typeof annex)})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
(function(){"use strict";Math&&console.log("once"),Math&&(console.log("inner"),console.log("outer")),console.log("hoisted in its block");for(var i=0;i<2;i++)console.log("each",i);try{{console.log(zone);let zone=1}}catch(error){console.log(error.name)}function shadowed(){console.log("outer")}console.log("inner"),shadowed();{function viaEval(){return eval("1 + 1")}console.log(viaEval())}})();(function(){{function annex(){console.log("annex")}annex()}console.log(typeof annex)})();
```

## prints {"mode":"minify","compress":{"module":true},"mangle":{"toplevel":true},"module":true}: code

```
(function(){Math&&console.log("once"),Math&&(console.log("inner"),console.log("outer")),console.log("hoisted in its block");for(var i=0;i<2;i++)console.log("each",i);try{{console.log(o);let o=1}}catch(n){console.log(n.name)}function shadowed(){console.log("outer")}console.log("inner"),shadowed();{function viaEval(){return eval("1 + 1")}console.log(viaEval())}})();console.log("annex"),console.log(typeof annex);
```

## prints {"mode":"copy"}: code

```
// A strict block's function is bound in the block alone, so one read once moves there.
(function () {
	"use strict";
	if (Math) {
		function log() {
			console.log("once");
		}
		log();
	}
	if (Math) {
		function inner() {
			console.log("inner");
		}
		function outer() {
			inner();
			console.log("outer");
		}
		outer();
	}
	{
		later();
		function later() {
			console.log("hoisted in its block");
		}
	}
	for (var i = 0; i < 2; i++) {
		function each() {
			console.log("each", i);
		}
		each();
	}
	try {
		{
			early();
			let zone = 1;
			function early() {
				console.log(zone);
			}
		}
	} catch (error) {
		console.log(error.name);
	}
	function shadowed() {
		console.log("outer");
	}
	{
		function shadowed() {
			console.log("inner");
		}
		shadowed();
	}
	shadowed();
	{
		function viaEval() {
			return eval("1 + 1");
		}
		console.log(viaEval());
	}
})();
// Sloppy, Annex B also binds it in the function, which stays.
(function () {
	{
		function annex() {
			console.log("annex");
		}
		annex();
	}
	console.log(typeof annex);
})();

```
