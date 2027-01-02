## tokenizes: tokens

```
comment[0,77|2,77|0,2]// comment[78,155|80,155|78,80]// function[156,164] name[165,168] ([168,169] )[169,170] {[171,172] return[174,180] num[181,182] ;[182,183] }[184,185] function[186,194] name[195,199] ([199,200] name[200,205] )[205,206] {[207,208] name[210,217] .[217,218] name[218,221] ([221,222] name[222,227] )[227,228] ;[228,229] }[230,231] function[232,240] name[241,246] ([246,247] )[247,248] {[249,250] switch[252,258] ([259,260] num[260,261] )[261,262] {[263,264] case[267,271] num[272,273] :[273,274] var[278,281] name[282,283] =[284,285] num[286,287] ;[287,288] case[291,295] name[296,299] ([299,300] )[300,301] :[301,302] name[306,313] .[313,314] name[314,317] ([317,318] string[318,323|319,322]="foo" )[323,324] ;[324,325] case[328,332] num[333,334] :[334,335] name[339,346] .[346,347] name[347,350] ([350,351] name[351,352] )[352,353] ;[353,354] }[356,357] }[358,359] name[360,365] ([365,366] )[366,367] ;[367,368] name[369,374] ([374,375] )[375,376] ;[376,377] function[378,386] name[387,393] ([393,394] name[394,395] )[395,396] {[397,398] switch[400,406] ([407,408] string[408,411|409,410]="a" )[411,412] {[413,414] case[417,421] string[422,425|423,424]="b" :[425,426] if[430,432] ([433,434] name[434,435] )[435,436] {[437,438] var[443,446] name[447,448] =[449,450] num[451,452] ;[452,453] }[457,458] name[462,469] .[469,470] name[470,473] ([473,474] string[474,481|475,480]="never" )[481,482] ;[482,483] break[487,492] ;[492,493] case[496,500] string[501,504|502,503]="c" :[504,505] name[509,510] ++/--[510,512] ;[512,513] case[516,520] name[521,524] ([524,525] )[525,526] :[526,527] name[531,538] .[538,539] name[539,542] ([542,543] string[543,549|544,548]="zero" )[549,550] ;[550,551] break[555,560] ;[560,561] default[564,571] :[571,572] name[576,580] ([580,581] name[581,582] +/-[583,584] string[585,588|586,587]=":" +/-[589,590] name[591,592] )[592,593] ;[593,594] }[596,597] }[598,599] name[600,606] ([606,607] num[607,608] )[608,609] ;[609,610] name[611,617] ([617,618] num[618,619] )[619,620] ;[620,621] function[622,630] name[631,638] ([638,639] )[639,640] {[641,642] switch[644,650] ([651,652] num[652,653] )[653,654] {[655,656] case[659,663] num[664,665] :[665,666] name[670,673] name[674,675] =[676,677] num[678,679] ;[679,680] case[683,687] name[688,691] ([691,692] )[692,693] :[693,694] break[698,703] ;[703,704] default[707,714] :[714,715] try[719,722] {[723,724] name[729,730] =[731,732] num[733,734] ;[734,735] }[739,740] catch[741,746] ([747,748] name[748,749] )[749,750] {[751,752] name[757,764] .[764,765] name[765,768] ([768,769] string[769,778|770,777]="lexical" ,[778,779] name[780,781] .[781,782] name[782,786] )[786,787] ;[787,788] }[792,793] }[795,796] }[797,798] name[799,806] ([806,807] )[807,808] ;[808,809] name[810,817] ([817,818] )[818,819] ;[819,820] function[821,829] name[830,836] ([836,837] )[837,838] {[839,840] try[842,845] {[846,847] throw[850,855] num[856,857] ;[857,858] }[860,861] catch[862,867] ([868,869] name[869,870] )[870,871] {[872,873] switch[876,882] ([883,884] true[884,888] )[888,889] {[890,891] case[895,899] false[900,905] :[905,906] var[911,914] name[915,916] =[917,918] num[919,920] ;[920,921] case[925,929] name[930,933] ([933,934] )[934,935] </>/<=/>=[936,937] num[938,939] :[939,940] break[945,950] ;[950,951] default[955,962] :[962,963] name[968,975] .[975,976] name[976,979] ([979,980] string[980,988|981,987]="caught" ,[988,989] name[990,991] )[991,992] ;[992,993] }[996,997] }[999,1000] }[1001,1002] name[1003,1009] ([1009,1010] )[1010,1011] ;[1011,1012] name[1013,1019] ([1019,1020] )[1020,1021] ;[1021,1022] end=1023
```

## parses: tree

```
Program[0,1023] sourceType="module"
  body[0]: FunctionDeclaration[156,185]
    id: Identifier[165,168] name="foo"
    body: BlockStatement[171,185]
      body: ReturnStatement[174,183]
        argument: Literal[181,182] value=0 raw="0"
  body[1]: FunctionDeclaration[186,231]
    id: Identifier[195,199] name="show"
    params: Identifier[200,205] name="value"
    body: BlockStatement[207,231]
      body: ExpressionStatement[210,229]
        expression: CallExpression[210,228]
          callee: MemberExpression[210,221]
            object: Identifier[210,217] name="console"
            property: Identifier[218,221] name="log"
          arguments: Identifier[222,227] name="value"
  body[2]: FunctionDeclaration[232,359]
    id: Identifier[241,246] name="first"
    body: BlockStatement[249,359]
      body: SwitchStatement[252,357]
        discriminant: Literal[260,261] value=1 raw="1"
        cases[0]: SwitchCase[267,288]
          test: Literal[272,273] value=0 raw="0"
          consequent: VariableDeclaration[278,288] kind="var"
            declarations: VariableDeclarator[282,287]
              id: Identifier[282,283] name="x"
              init: Literal[286,287] value=1 raw="1"
        cases[1]: SwitchCase[291,325]
          test: CallExpression[296,301]
            callee: Identifier[296,299] name="foo"
          consequent: ExpressionStatement[306,325]
            expression: CallExpression[306,324]
              callee: MemberExpression[306,317]
                object: Identifier[306,313] name="console"
                property: Identifier[314,317] name="log"
              arguments: Literal[318,323] value="foo" raw="\"foo\""
        cases[2]: SwitchCase[328,354]
          test: Literal[333,334] value=1 raw="1"
          consequent: ExpressionStatement[339,354]
            expression: CallExpression[339,353]
              callee: MemberExpression[339,350]
                object: Identifier[339,346] name="console"
                property: Identifier[347,350] name="log"
              arguments: Identifier[351,352] name="x"
  body[3]: ExpressionStatement[360,368]
    expression: CallExpression[360,367]
      callee: Identifier[360,365] name="first"
  body[4]: ExpressionStatement[369,377]
    expression: CallExpression[369,376]
      callee: Identifier[369,374] name="first"
  body[5]: FunctionDeclaration[378,599]
    id: Identifier[387,393] name="second"
    params: Identifier[394,395] name="y"
    body: BlockStatement[397,599]
      body: SwitchStatement[400,597]
        discriminant: Literal[408,411] value="a" raw="\"a\""
        cases[0]: SwitchCase[417,493]
          test: Literal[422,425] value="b" raw="\"b\""
          consequent[0]: IfStatement[430,458]
            test: Identifier[434,435] name="y"
            consequent: BlockStatement[437,458]
              body: VariableDeclaration[443,453] kind="var"
                declarations: VariableDeclarator[447,452]
                  id: Identifier[447,448] name="z"
                  init: Literal[451,452] value=2 raw="2"
          consequent[1]: ExpressionStatement[462,483]
            expression: CallExpression[462,482]
              callee: MemberExpression[462,473]
                object: Identifier[462,469] name="console"
                property: Identifier[470,473] name="log"
              arguments: Literal[474,481] value="never" raw="\"never\""
          consequent[2]: BreakStatement[487,493]
        cases[1]: SwitchCase[496,513]
          test: Literal[501,504] value="c" raw="\"c\""
          consequent: ExpressionStatement[509,513]
            expression: UpdateExpression[509,512] operator="++"
              argument: Identifier[509,510] name="y"
        cases[2]: SwitchCase[516,561]
          test: CallExpression[521,526]
            callee: Identifier[521,524] name="foo"
          consequent[0]: ExpressionStatement[531,551]
            expression: CallExpression[531,550]
              callee: MemberExpression[531,542]
                object: Identifier[531,538] name="console"
                property: Identifier[539,542] name="log"
              arguments: Literal[543,549] value="zero" raw="\"zero\""
          consequent[1]: BreakStatement[555,561]
        cases[3]: SwitchCase[564,594]
          consequent: ExpressionStatement[576,594]
            expression: CallExpression[576,593]
              callee: Identifier[576,580] name="show"
              arguments: BinaryExpression[581,592] operator="+"
                left: BinaryExpression[581,588] operator="+"
                  left: Identifier[581,582] name="y"
                  right: Literal[585,588] value=":" raw="\":\""
                right: Identifier[591,592] name="z"
  body[6]: ExpressionStatement[600,610]
    expression: CallExpression[600,609]
      callee: Identifier[600,606] name="second"
      arguments: Literal[607,608] value=1 raw="1"
  body[7]: ExpressionStatement[611,621]
    expression: CallExpression[611,620]
      callee: Identifier[611,617] name="second"
      arguments: Literal[618,619] value=2 raw="2"
  body[8]: FunctionDeclaration[622,798]
    id: Identifier[631,638] name="lexical"
    body: BlockStatement[641,798]
      body: SwitchStatement[644,796]
        discriminant: Literal[652,653] value=1 raw="1"
        cases[0]: SwitchCase[659,680]
          test: Literal[664,665] value=0 raw="0"
          consequent: VariableDeclaration[670,680] kind="let"
            declarations: VariableDeclarator[674,679]
              id: Identifier[674,675] name="w"
              init: Literal[678,679] value=3 raw="3"
        cases[1]: SwitchCase[683,704]
          test: CallExpression[688,693]
            callee: Identifier[688,691] name="foo"
          consequent: BreakStatement[698,704]
        cases[2]: SwitchCase[707,793]
          consequent: TryStatement[719,793]
            block: BlockStatement[723,740]
              body: ExpressionStatement[729,735]
                expression: AssignmentExpression[729,734] operator="="
                  left: Identifier[729,730] name="w"
                  right: Literal[733,734] value=4 raw="4"
            handler: CatchClause[741,793]
              param: Identifier[748,749] name="e"
              body: BlockStatement[751,793]
                body: ExpressionStatement[757,788]
                  expression: CallExpression[757,787]
                    callee: MemberExpression[757,768]
                      object: Identifier[757,764] name="console"
                      property: Identifier[765,768] name="log"
                    arguments[0]: Literal[769,778] value="lexical" raw="\"lexical\""
                    arguments[1]: MemberExpression[780,786]
                      object: Identifier[780,781] name="e"
                      property: Identifier[782,786] name="name"
  body[9]: ExpressionStatement[799,809]
    expression: CallExpression[799,808]
      callee: Identifier[799,806] name="lexical"
  body[10]: ExpressionStatement[810,820]
    expression: CallExpression[810,819]
      callee: Identifier[810,817] name="lexical"
  body[11]: FunctionDeclaration[821,1002]
    id: Identifier[830,836] name="caught"
    body: BlockStatement[839,1002]
      body: TryStatement[842,1000]
        block: BlockStatement[846,861]
          body: ThrowStatement[850,858]
            argument: Literal[856,857] value=5 raw="5"
        handler: CatchClause[862,1000]
          param: Identifier[869,870] name="e"
          body: BlockStatement[872,1000]
            body: SwitchStatement[876,997]
              discriminant: Literal[884,888] value=true raw="true"
              cases[0]: SwitchCase[895,921]
                test: Literal[900,905] value=false raw="false"
                consequent: VariableDeclaration[911,921] kind="var"
                  declarations: VariableDeclarator[915,920]
                    id: Identifier[915,916] name="e"
                    init: Literal[919,920] value=6 raw="6"
              cases[1]: SwitchCase[925,951]
                test: BinaryExpression[930,939] operator=">"
                  left: CallExpression[930,935]
                    callee: Identifier[930,933] name="foo"
                  right: Literal[938,939] value=0 raw="0"
                consequent: BreakStatement[945,951]
              cases[2]: SwitchCase[955,993]
                consequent: ExpressionStatement[968,993]
                  expression: CallExpression[968,992]
                    callee: MemberExpression[968,979]
                      object: Identifier[968,975] name="console"
                      property: Identifier[976,979] name="log"
                    arguments[0]: Literal[980,988] value="caught" raw="\"caught\""
                    arguments[1]: Identifier[990,991] name="e"
  body[12]: ExpressionStatement[1003,1012]
    expression: CallExpression[1003,1011]
      callee: Identifier[1003,1009] name="caught"
  body[13]: ExpressionStatement[1013,1022]
    expression: CallExpression[1013,1021]
      callee: Identifier[1013,1019] name="caught"
```

## prints {"mode":"beautify"}: code

```
function foo() {
  return 0;
}
function show(value) {
  console.log(value);
}
function first() {
  switch (1) {
    case 0:
      var x = 1;
    case foo():
      console.log("foo");
    case 1:
      console.log(x);
  }
}
first();
first();
function second(y) {
  switch ("a") {
    case "b":
      if (y) {
        var z = 2;
      }
      console.log("never");
      break;
    case "c":
      y++;
    case foo():
      console.log("zero");
      break;
    default:
      show(y + ":" + z);
  }
}
second(1);
second(2);
function lexical() {
  switch (1) {
    case 0:
      let w = 3;
    case foo():
      break;
    default:
      try {
        w = 4;
      } catch (e) {
        console.log("lexical", e.name);
      }
  }
}
lexical();
lexical();
function caught() {
  try {
    throw 5;
  } catch (e) {
    switch (true) {
      case false:
        var e = 6;
      case foo() > 0:
        break;
      default:
        console.log("caught", e);
    }
  }
}
caught();
caught();
```

## prints {"mode":"minify"}: code

```
function foo(){return 0}function show(value){console.log(value)}function first(){switch(1){case 0:var x=1;case foo():console.log("foo");case 1:console.log(x)}}first();first();function second(y){switch("a"){case"b":if(y){var z=2}console.log("never");break;case"c":y++;case foo():console.log("zero");break;default:show(y+":"+z)}}second(1);second(2);function lexical(){switch(1){case 0:let w=3;case foo():break;default:try{w=4}catch(e){console.log("lexical",e.name)}}}lexical();lexical();function caught(){try{throw 5}catch(e){switch(true){case false:var e=6;case foo()>0:break;default:console.log("caught",e)}}}caught();caught();
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function first(){console.log(void 0)}first();first();function second(y){console.log(y+":"+void 0)}second(1),second(2);function lexical(){}lexical();lexical();function caught(){try{throw 5}catch(e){console.log("caught",e)}}caught();caught();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function foo(){return 0}function show(value){console.log(value)}function first(){foo()===1&&console.log("foo");console.log(void 0)}first();first();function second(y){foo()==="a"?console.log("zero"):show(y+":"+void 0)}second(1);second(2);function lexical(){switch(1){case 0:case foo():}}lexical();lexical();function caught(){try{throw 5}catch(e){switch(!0){case foo()>0:break;default:console.log("caught",e)}}}caught();caught();
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"toplevel":true}}: code

```
function e(){console.log(void 0)}e();e();function o(e){console.log(e+":"+void 0)}o(1),o(2);function c(){}c();c();function a(){try{throw 5}catch(e){console.log("caught",e)}}a();a();
```

## prints {"mode":"copy"}: code

```
// A `switch` on a literal never enters a case testing another literal before
// any case that may match: it goes, its `var`s declared before the `switch`.
function foo() {
	return 0;
}
function show(value) {
	console.log(value);
}
function first() {
	switch (1) {
		case 0:
			var x = 1;
		case foo():
			console.log("foo");
		case 1:
			console.log(x);
	}
}
first();
first();
function second(y) {
	switch ("a") {
		case "b":
			if (y) {
				var z = 2;
			}
			console.log("never");
			break;
		case "c":
			y++;
		case foo():
			console.log("zero");
			break;
		default:
			show(y + ":" + z);
	}
}
second(1);
second(2);
function lexical() {
	switch (1) {
		case 0:
			let w = 3;
		case foo():
			break;
		default:
			try {
				w = 4;
			} catch (e) {
				console.log("lexical", e.name);
			}
	}
}
lexical();
lexical();
function caught() {
	try {
		throw 5;
	} catch (e) {
		switch (true) {
			case false:
				var e = 6;
			case foo() > 0:
				break;
			default:
				console.log("caught", e);
		}
	}
}
caught();
caught();

```

## prints {"mode":"minify","compress":{"toplevel":true,"pure_conversions":false},"mangle":false}: code

```
function first(){console.log(void 0)}first();first();function second(y){console.log(y+":"+void 0)}second(1),second(2);function lexical(){switch(1){case 0:let w=3;default:try{w=4}catch(e){console.log("lexical",e.name)}}}lexical();lexical();function caught(){try{throw 5}catch(e){console.log("caught",e)}}caught();caught();
```
