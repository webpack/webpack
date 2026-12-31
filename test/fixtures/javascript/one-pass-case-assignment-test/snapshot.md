## tokenizes: tokens

```
comment[0,67|2,67|0,2]// var[68,71] name[72,73] ;[73,74] function[75,83] name[84,87] ([87,88] name[88,89] )[89,90] {[91,92] switch[94,100] ([101,102] name[102,103] )[103,104] {[105,106] case[109,113] name[114,115] =[116,117] num[118,119] :[119,120] name[124,131] .[131,132] name[132,135] ([135,136] string[136,141|137,140]="one" ,[141,142] name[143,144] )[144,145] ;[145,146] break[150,155] ;[155,156] default[159,166] :[166,167] name[171,178] .[178,179] name[179,182] ([182,183] string[183,190|184,189]="other" ,[190,191] name[192,193] )[193,194] ;[194,195] }[197,198] }[199,200] name[201,204] ([204,205] num[205,206] )[206,207] ;[207,208] name[209,212] ([212,213] num[213,214] )[214,215] ;[215,216] ([217,218] function[218,226] ([227,228] name[228,229] )[229,230] {[231,232] switch[234,240] ([241,242] num[242,243] )[243,244] {[245,246] case[249,253] name[254,255] =[256,257] num[258,259] :[259,260] name[264,271] .[271,272] name[272,275] ([275,276] name[276,277] )[277,278] ;[278,279] break[283,288] ;[288,289] default[292,299] :[299,300] name[304,311] .[311,312] name[312,315] ([315,316] num[316,317] )[317,318] ;[318,319] break[323,328] ;[328,329] }[331,332] }[333,334] )[334,335] ([335,336] num[336,337] )[337,338] ;[338,339] var[340,343] name[344,345] =[346,347] {[348,349] name[351,354] name[355,356] ([356,357] name[357,362] )[362,363] {[364,365] name[368,375] .[375,376] name[376,379] ([379,380] string[380,385|381,384]="set" ,[385,386] name[387,392] )[392,393] ;[393,394] }[396,397] }[398,399] ;[399,400] function[401,409] name[410,416] ([416,417] name[417,418] )[418,419] {[420,421] switch[423,429] ([430,431] name[431,432] )[432,433] {[434,435] case[438,442] name[443,444] .[444,445] name[445,446] =[447,448] num[449,450] :[450,451] name[455,462] .[462,463] name[463,466] ([466,467] string[467,476|468,475]="matched" )[476,477] ;[477,478] break[482,487] ;[487,488] default[491,498] :[498,499] name[503,510] .[510,511] name[511,514] ([514,515] string[515,523|516,522]="missed" )[523,524] ;[524,525] }[527,528] }[529,530] name[531,537] ([537,538] num[538,539] )[539,540] ;[540,541] name[542,548] ([548,549] num[549,550] )[550,551] ;[551,552] var[553,556] name[557,562] =[563,564] num[565,566] ;[566,567] function[568,576] name[577,584] ([584,585] name[585,586] )[586,587] {[588,589] switch[591,597] ([598,599] name[599,600] )[600,601] {[602,603] case[606,610] name[611,616] _=[617,619] num[620,621] :[621,622] return[626,632] string[633,638|634,637]="hit" +/-[639,640] name[641,646] ;[646,647] default[650,657] :[657,658] return[662,668] string[669,675|670,674]="miss" +/-[676,677] name[678,683] ;[683,684] }[686,687] }[688,689] name[690,697] .[697,698] name[698,701] ([701,702] name[702,709] ([709,710] num[710,711] )[711,712] ,[712,713] name[714,721] ([721,722] num[722,723] )[723,724] ,[724,725] name[726,733] ([733,734] num[734,735] )[735,736] )[736,737] ;[737,738] function[739,747] name[748,753] ([753,754] name[754,755] )[755,756] {[757,758] switch[760,766] ([767,768] name[768,769] )[769,770] {[771,772] case[775,779] name[780,781] =[782,783] name[784,785] &&[786,788] num[789,790] :[790,791] name[795,802] .[802,803] name[803,806] ([806,807] string[807,814|808,813]="alone" ,[814,815] name[816,817] )[817,818] ;[818,819] }[821,822] }[823,824] name[825,830] ([830,831] num[831,832] )[832,833] ;[833,834] name[835,840] ([840,841] num[841,842] )[842,843] ;[843,844] end=845
```

## parses: tree

```
Program[0,845] sourceType="module"
  body[0]: VariableDeclaration[68,74] kind="var"
    declarations: VariableDeclarator[72,73]
      id: Identifier[72,73] name="a"
  body[1]: FunctionDeclaration[75,200]
    id: Identifier[84,87] name="one"
    params: Identifier[88,89] name="x"
    body: BlockStatement[91,200]
      body: SwitchStatement[94,198]
        discriminant: Identifier[102,103] name="x"
        cases[0]: SwitchCase[109,156]
          test: AssignmentExpression[114,119] operator="="
            left: Identifier[114,115] name="a"
            right: Literal[118,119] value=1 raw="1"
          consequent[0]: ExpressionStatement[124,146]
            expression: CallExpression[124,145]
              callee: MemberExpression[124,135]
                object: Identifier[124,131] name="console"
                property: Identifier[132,135] name="log"
              arguments[0]: Literal[136,141] value="one" raw="\"one\""
              arguments[1]: Identifier[143,144] name="a"
          consequent[1]: BreakStatement[150,156]
        cases[1]: SwitchCase[159,195]
          consequent: ExpressionStatement[171,195]
            expression: CallExpression[171,194]
              callee: MemberExpression[171,182]
                object: Identifier[171,178] name="console"
                property: Identifier[179,182] name="log"
              arguments[0]: Literal[183,190] value="other" raw="\"other\""
              arguments[1]: Identifier[192,193] name="a"
  body[2]: ExpressionStatement[201,208]
    expression: CallExpression[201,207]
      callee: Identifier[201,204] name="one"
      arguments: Literal[205,206] value=1 raw="1"
  body[3]: ExpressionStatement[209,216]
    expression: CallExpression[209,215]
      callee: Identifier[209,212] name="one"
      arguments: Literal[213,214] value=2 raw="2"
  body[4]: ExpressionStatement[217,339]
    expression: CallExpression[217,338]
      callee: FunctionExpression[218,334]
        params: Identifier[228,229] name="b"
        body: BlockStatement[231,334]
          body: SwitchStatement[234,332]
            discriminant: Literal[242,243] value=1 raw="1"
            cases[0]: SwitchCase[249,289]
              test: AssignmentExpression[254,259] operator="="
                left: Identifier[254,255] name="b"
                right: Literal[258,259] value=1 raw="1"
              consequent[0]: ExpressionStatement[264,279]
                expression: CallExpression[264,278]
                  callee: MemberExpression[264,275]
                    object: Identifier[264,271] name="console"
                    property: Identifier[272,275] name="log"
                  arguments: Identifier[276,277] name="b"
              consequent[1]: BreakStatement[283,289]
            cases[1]: SwitchCase[292,329]
              consequent[0]: ExpressionStatement[304,319]
                expression: CallExpression[304,318]
                  callee: MemberExpression[304,315]
                    object: Identifier[304,311] name="console"
                    property: Identifier[312,315] name="log"
                  arguments: Literal[316,317] value=2 raw="2"
              consequent[1]: BreakStatement[323,329]
      arguments: Literal[336,337] value=1 raw="1"
  body[5]: VariableDeclaration[340,400] kind="var"
    declarations: VariableDeclarator[344,399]
      id: Identifier[344,345] name="o"
      init: ObjectExpression[348,399]
        properties: Property[351,397] kind="set"
          key: Identifier[355,356] name="v"
          value: FunctionExpression[356,397]
            params: Identifier[357,362] name="value"
            body: BlockStatement[364,397]
              body: ExpressionStatement[368,394]
                expression: CallExpression[368,393]
                  callee: MemberExpression[368,379]
                    object: Identifier[368,375] name="console"
                    property: Identifier[376,379] name="log"
                  arguments[0]: Literal[380,385] value="set" raw="\"set\""
                  arguments[1]: Identifier[387,392] name="value"
  body[6]: FunctionDeclaration[401,530]
    id: Identifier[410,416] name="member"
    params: Identifier[417,418] name="x"
    body: BlockStatement[420,530]
      body: SwitchStatement[423,528]
        discriminant: Identifier[431,432] name="x"
        cases[0]: SwitchCase[438,488]
          test: AssignmentExpression[443,450] operator="="
            left: MemberExpression[443,446]
              object: Identifier[443,444] name="o"
              property: Identifier[445,446] name="v"
            right: Literal[449,450] value=2 raw="2"
          consequent[0]: ExpressionStatement[455,478]
            expression: CallExpression[455,477]
              callee: MemberExpression[455,466]
                object: Identifier[455,462] name="console"
                property: Identifier[463,466] name="log"
              arguments: Literal[467,476] value="matched" raw="\"matched\""
          consequent[1]: BreakStatement[482,488]
        cases[1]: SwitchCase[491,525]
          consequent: ExpressionStatement[503,525]
            expression: CallExpression[503,524]
              callee: MemberExpression[503,514]
                object: Identifier[503,510] name="console"
                property: Identifier[511,514] name="log"
              arguments: Literal[515,523] value="missed" raw="\"missed\""
  body[7]: ExpressionStatement[531,541]
    expression: CallExpression[531,540]
      callee: Identifier[531,537] name="member"
      arguments: Literal[538,539] value=2 raw="2"
  body[8]: ExpressionStatement[542,552]
    expression: CallExpression[542,551]
      callee: Identifier[542,548] name="member"
      arguments: Literal[549,550] value=3 raw="3"
  body[9]: VariableDeclaration[553,567] kind="var"
    declarations: VariableDeclarator[557,566]
      id: Identifier[557,562] name="count"
      init: Literal[565,566] value=0 raw="0"
  body[10]: FunctionDeclaration[568,689]
    id: Identifier[577,584] name="counted"
    params: Identifier[585,586] name="x"
    body: BlockStatement[588,689]
      body: SwitchStatement[591,687]
        discriminant: Identifier[599,600] name="x"
        cases[0]: SwitchCase[606,647]
          test: AssignmentExpression[611,621] operator="+="
            left: Identifier[611,616] name="count"
            right: Literal[620,621] value=1 raw="1"
          consequent: ReturnStatement[626,647]
            argument: BinaryExpression[633,646] operator="+"
              left: Literal[633,638] value="hit" raw="\"hit\""
              right: Identifier[641,646] name="count"
        cases[1]: SwitchCase[650,684]
          consequent: ReturnStatement[662,684]
            argument: BinaryExpression[669,683] operator="+"
              left: Literal[669,675] value="miss" raw="\"miss\""
              right: Identifier[678,683] name="count"
  body[11]: ExpressionStatement[690,738]
    expression: CallExpression[690,737]
      callee: MemberExpression[690,701]
        object: Identifier[690,697] name="console"
        property: Identifier[698,701] name="log"
      arguments[0]: CallExpression[702,712]
        callee: Identifier[702,709] name="counted"
        arguments: Literal[710,711] value=1 raw="1"
      arguments[1]: CallExpression[714,724]
        callee: Identifier[714,721] name="counted"
        arguments: Literal[722,723] value=1 raw="1"
      arguments[2]: CallExpression[726,736]
        callee: Identifier[726,733] name="counted"
        arguments: Literal[734,735] value=3 raw="3"
  body[12]: FunctionDeclaration[739,824]
    id: Identifier[748,753] name="alone"
    params: Identifier[754,755] name="x"
    body: BlockStatement[757,824]
      body: SwitchStatement[760,822]
        discriminant: Identifier[768,769] name="x"
        cases: SwitchCase[775,819]
          test: AssignmentExpression[780,790] operator="="
            left: Identifier[780,781] name="a"
            right: LogicalExpression[784,790] operator="&&"
              left: Identifier[784,785] name="x"
              right: Literal[789,790] value=2 raw="2"
          consequent: ExpressionStatement[795,819]
            expression: CallExpression[795,818]
              callee: MemberExpression[795,806]
                object: Identifier[795,802] name="console"
                property: Identifier[803,806] name="log"
              arguments[0]: Literal[807,814] value="alone" raw="\"alone\""
              arguments[1]: Identifier[816,817] name="a"
  body[13]: ExpressionStatement[825,834]
    expression: CallExpression[825,833]
      callee: Identifier[825,830] name="alone"
      arguments: Literal[831,832] value=5 raw="5"
  body[14]: ExpressionStatement[835,844]
    expression: CallExpression[835,843]
      callee: Identifier[835,840] name="alone"
      arguments: Literal[841,842] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
var a;
function one(x) {
  switch (x) {
    case a = 1:
      console.log("one", a);
      break;
    default:
      console.log("other", a);
  }
}
one(1);
one(2);
(
  function (b) {
    switch (1) {
      case b = 1:
        console.log(b);
        break;
      default:
        console.log(2);
        break;
    }
  }
)(1);
var o = {
  set v(value) {
    console.log("set", value);
  },
};
function member(x) {
  switch (x) {
    case o.v = 2:
      console.log("matched");
      break;
    default:
      console.log("missed");
  }
}
member(2);
member(3);
var count = 0;
function counted(x) {
  switch (x) {
    case count += 1:
      return "hit" + count;
    default:
      return "miss" + count;
  }
}
console.log(counted(1), counted(1), counted(3));
function alone(x) {
  switch (x) {
    case a = x && 2:
      console.log("alone", a);
  }
}
alone(5);
alone(0);
```

## prints {"mode":"minify"}: code

```
var a;function one(x){switch(x){case a=1:console.log("one",a);break;default:console.log("other",a)}}one(1);one(2);(function(b){switch(1){case b=1:console.log(b);break;default:console.log(2);break}})(1);var o={set v(value){console.log("set",value)}};function member(x){switch(x){case o.v=2:console.log("matched");break;default:console.log("missed")}}member(2);member(3);var count=0;function counted(x){switch(x){case count+=1:return"hit"+count;default:return"miss"+count}}console.log(counted(1),counted(1),counted(3));function alone(x){switch(x){case a=x&&2:console.log("alone",a)}}alone(5);alone(0);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var a;function one(x){x===(a=1)?console.log("one",a):console.log("other",a)}one(1),one(2),console.log(1);var o={set v(value){console.log("set",value)}};function member(x){x===(o.v=2)?console.log("matched"):console.log("missed")}member(2),member(3);var count=0;function counted(x){return x===(count+=1)?"hit"+count:"miss"+count}console.log(counted(1),counted(1),counted(3));function alone(x){x===(a=x&&2)&&console.log("alone",a)}alone(5),alone(0);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var a;function one(x){x===(a=1)?console.log("one",a):console.log("other",a)}one(1),one(2),console.log(1);var o={set v(value){console.log("set",value)}};function member(x){x===(o.v=2)?console.log("matched"):console.log("missed")}member(2),member(3);var count=0;function counted(x){return x===(count+=1)?"hit"+count:"miss"+count}console.log(counted(1),counted(1),counted(3));function alone(x){x===(a=x&&2)&&console.log("alone",a)}alone(5),alone(0);
```

## prints {"mode":"copy"}: code

```
// A case's test setting a name prints in parentheses beside `===`.
var a;
function one(x) {
	switch (x) {
		case a = 1:
			console.log("one", a);
			break;
		default:
			console.log("other", a);
	}
}
one(1);
one(2);
(function (b) {
	switch (1) {
		case b = 1:
			console.log(b);
			break;
		default:
			console.log(2);
			break;
	}
})(1);
var o = {
	set v(value) {
		console.log("set", value);
	}
};
function member(x) {
	switch (x) {
		case o.v = 2:
			console.log("matched");
			break;
		default:
			console.log("missed");
	}
}
member(2);
member(3);
var count = 0;
function counted(x) {
	switch (x) {
		case count += 1:
			return "hit" + count;
		default:
			return "miss" + count;
	}
}
console.log(counted(1), counted(1), counted(3));
function alone(x) {
	switch (x) {
		case a = x && 2:
			console.log("alone", a);
	}
}
alone(5);
alone(0);

```
