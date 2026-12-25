## tokenizes: tokens

```
comment[0,72|2,72|0,2]// comment[73,149|75,149|73,75]// var[150,153] name[154,157] =[158,159] [[160,161] ][161,162] ;[162,163] function[164,172] name[173,174] ([174,175] name[175,180] )[180,181] {[182,183] name[185,188] .[188,189] name[189,193] ([193,194] string[194,197|195,196]="x" +/-[198,199] name[200,205] )[205,206] ;[206,207] }[208,209] function[210,218] name[219,220] ([220,221] name[221,226] )[226,227] {[228,229] name[231,234] .[234,235] name[235,239] ([239,240] name[240,245] )[245,246] ;[246,247] return[249,255] name[256,261] ;[261,262] }[263,264] function[265,273] name[274,277] ([277,278] name[278,279] )[279,280] {[281,282] var[284,287] name[288,292] =[293,294] string[295,297|296,296]="" ;[297,298] name[300,303] .[303,304] name[304,308] ([308,309] string[309,314|310,313]="run" )[314,315] ;[315,316] if[318,320] ([321,322] name[322,323] ([323,324] name[324,325] &[326,327] num[328,329] )[329,330] )[330,331] name[332,333] ([333,334] num[334,335] )[335,336] ;[336,337] else[339,343] if[344,346] ([347,348] name[348,349] ([349,350] name[350,351] &[352,353] num[354,355] )[355,356] )[356,357] name[358,359] ([359,360] num[360,361] )[361,362] ;[362,363] name[365,368] .[368,369] name[369,373] ([373,374] string[374,385|375,384]="different" )[385,386] ;[386,387] if[389,391] ([392,393] name[393,394] ([394,395] name[395,396] &[397,398] num[399,400] )[400,401] )[401,402] name[403,404] ([404,405] num[405,406] )[406,407] ;[407,408] else[410,414] if[415,417] ([418,419] name[419,420] ([420,421] name[421,422] &[423,424] num[425,426] )[426,427] )[427,428] name[429,430] ([430,431] num[431,432] )[432,433] ;[433,434] else[436,440] name[441,442] ([442,443] num[443,444] )[444,445] ;[445,446] name[448,451] .[451,452] name[452,456] ([456,457] string[457,463|458,462]="else" )[463,464] ;[464,465] if[467,469] ([470,471] name[471,472] ([472,473] name[473,474] &[475,476] num[477,478] )[478,479] )[479,480] name[481,485] _=[486,488] string[489,492|490,491]="a" ;[492,493] else[495,499] if[500,502] ([503,504] name[504,505] ([505,506] name[506,507] &[508,509] num[510,511] )[511,512] )[512,513] name[514,518] _=[519,521] string[522,525|523,524]="a" ;[525,526] name[528,531] .[531,532] name[532,536] ([536,537] name[537,541] )[541,542] ;[542,543] if[545,547] ([548,549] name[549,550] ([550,551] name[551,552] &[553,554] num[555,556] )[556,557] )[557,558] name[559,560] ([560,561] num[561,563] )[563,564] ;[564,565] else[567,571] {[572,573] if[576,578] ([579,580] name[580,581] ([581,582] name[582,583] &[584,585] num[586,587] )[587,588] )[588,589] name[590,591] ([591,592] num[592,594] )[594,595] ;[595,596] }[598,599] name[601,604] .[604,605] name[605,609] ([609,610] string[610,617|611,616]="block" )[617,618] ;[618,619] if[621,623] ([624,625] name[625,626] ([626,627] name[627,628] &[629,630] num[631,632] )[632,633] )[633,634] name[635,636] ([636,637] num[637,639] )[639,640] ;[640,641] else[643,647] if[648,650] ([651,652] ([652,653] name[653,654] ([654,655] name[655,656] &[657,658] num[659,660] )[660,661] ,[661,662] name[663,664] ([664,665] name[665,666] &[667,668] num[669,670] )[670,671] )[671,672] )[672,673] name[674,675] ([675,676] num[676,678] )[678,679] ;[679,680] name[682,685] .[685,686] name[686,690] ([690,691] string[691,701|692,700]="sequence" )[701,702] ;[702,703] }[704,705] for[706,709] ([710,711] var[711,714] name[715,716] =[717,718] num[719,720] ;[720,721] name[722,723] </>/<=/>=[724,725] num[726,727] ;[727,728] name[729,730] ++/--[730,732] )[732,733] name[734,737] ([737,738] name[738,739] )[739,740] ;[740,741] name[742,749] .[749,750] name[750,753] ([753,754] name[754,757] .[757,758] name[758,762] ([762,763] )[763,764] )[764,765] ;[765,766] end=767
```

## parses: tree

```
Program[0,767] sourceType="module"
  body[0]: VariableDeclaration[150,163] kind="var"
    declarations: VariableDeclarator[154,162]
      id: Identifier[154,157] name="log"
      init: ArrayExpression[160,162]
  body[1]: FunctionDeclaration[164,209]
    id: Identifier[173,174] name="x"
    params: Identifier[175,180] name="value"
    body: BlockStatement[182,209]
      body: ExpressionStatement[185,207]
        expression: CallExpression[185,206]
          callee: MemberExpression[185,193]
            object: Identifier[185,188] name="log"
            property: Identifier[189,193] name="push"
          arguments: BinaryExpression[194,205] operator="+"
            left: Literal[194,197] value="x" raw="\"x\""
            right: Identifier[200,205] name="value"
  body[2]: FunctionDeclaration[210,264]
    id: Identifier[219,220] name="t"
    params: Identifier[221,226] name="value"
    body: BlockStatement[228,264]
      body[0]: ExpressionStatement[231,247]
        expression: CallExpression[231,246]
          callee: MemberExpression[231,239]
            object: Identifier[231,234] name="log"
            property: Identifier[235,239] name="push"
          arguments: Identifier[240,245] name="value"
      body[1]: ReturnStatement[249,262]
        argument: Identifier[256,261] name="value"
  body[3]: FunctionDeclaration[265,705]
    id: Identifier[274,277] name="run"
    params: Identifier[278,279] name="i"
    body: BlockStatement[281,705]
      body[0]: VariableDeclaration[284,298] kind="var"
        declarations: VariableDeclarator[288,297]
          id: Identifier[288,292] name="text"
          init: Literal[295,297] raw="\"\""
      body[1]: ExpressionStatement[300,316]
        expression: CallExpression[300,315]
          callee: MemberExpression[300,308]
            object: Identifier[300,303] name="log"
            property: Identifier[304,308] name="push"
          arguments: Literal[309,314] value="run" raw="\"run\""
      body[2]: IfStatement[318,363]
        test: CallExpression[322,330]
          callee: Identifier[322,323] name="t"
          arguments: BinaryExpression[324,329] operator="&"
            left: Identifier[324,325] name="i"
            right: Literal[328,329] value=1 raw="1"
        consequent: ExpressionStatement[332,337]
          expression: CallExpression[332,336]
            callee: Identifier[332,333] name="x"
            arguments: Literal[334,335] value=6 raw="6"
        alternate: IfStatement[344,363]
          test: CallExpression[348,356]
            callee: Identifier[348,349] name="t"
            arguments: BinaryExpression[350,355] operator="&"
              left: Identifier[350,351] name="i"
              right: Literal[354,355] value=2 raw="2"
          consequent: ExpressionStatement[358,363]
            expression: CallExpression[358,362]
              callee: Identifier[358,359] name="x"
              arguments: Literal[360,361] value=7 raw="7"
      body[3]: ExpressionStatement[365,387]
        expression: CallExpression[365,386]
          callee: MemberExpression[365,373]
            object: Identifier[365,368] name="log"
            property: Identifier[369,373] name="push"
          arguments: Literal[374,385] value="different" raw="\"different\""
      body[4]: IfStatement[389,446]
        test: CallExpression[393,401]
          callee: Identifier[393,394] name="t"
          arguments: BinaryExpression[395,400] operator="&"
            left: Identifier[395,396] name="i"
            right: Literal[399,400] value=1 raw="1"
        consequent: ExpressionStatement[403,408]
          expression: CallExpression[403,407]
            callee: Identifier[403,404] name="x"
            arguments: Literal[405,406] value=8 raw="8"
        alternate: IfStatement[415,446]
          test: CallExpression[419,427]
            callee: Identifier[419,420] name="t"
            arguments: BinaryExpression[421,426] operator="&"
              left: Identifier[421,422] name="i"
              right: Literal[425,426] value=2 raw="2"
          consequent: ExpressionStatement[429,434]
            expression: CallExpression[429,433]
              callee: Identifier[429,430] name="x"
              arguments: Literal[431,432] value=8 raw="8"
          alternate: ExpressionStatement[441,446]
            expression: CallExpression[441,445]
              callee: Identifier[441,442] name="x"
              arguments: Literal[443,444] value=9 raw="9"
      body[5]: ExpressionStatement[448,465]
        expression: CallExpression[448,464]
          callee: MemberExpression[448,456]
            object: Identifier[448,451] name="log"
            property: Identifier[452,456] name="push"
          arguments: Literal[457,463] value="else" raw="\"else\""
      body[6]: IfStatement[467,526]
        test: CallExpression[471,479]
          callee: Identifier[471,472] name="t"
          arguments: BinaryExpression[473,478] operator="&"
            left: Identifier[473,474] name="i"
            right: Literal[477,478] value=1 raw="1"
        consequent: ExpressionStatement[481,493]
          expression: AssignmentExpression[481,492] operator="+="
            left: Identifier[481,485] name="text"
            right: Literal[489,492] value="a" raw="\"a\""
        alternate: IfStatement[500,526]
          test: CallExpression[504,512]
            callee: Identifier[504,505] name="t"
            arguments: BinaryExpression[506,511] operator="&"
              left: Identifier[506,507] name="i"
              right: Literal[510,511] value=2 raw="2"
          consequent: ExpressionStatement[514,526]
            expression: AssignmentExpression[514,525] operator="+="
              left: Identifier[514,518] name="text"
              right: Literal[522,525] value="a" raw="\"a\""
      body[7]: ExpressionStatement[528,543]
        expression: CallExpression[528,542]
          callee: MemberExpression[528,536]
            object: Identifier[528,531] name="log"
            property: Identifier[532,536] name="push"
          arguments: Identifier[537,541] name="text"
      body[8]: IfStatement[545,599]
        test: CallExpression[549,557]
          callee: Identifier[549,550] name="t"
          arguments: BinaryExpression[551,556] operator="&"
            left: Identifier[551,552] name="i"
            right: Literal[555,556] value=1 raw="1"
        consequent: ExpressionStatement[559,565]
          expression: CallExpression[559,564]
            callee: Identifier[559,560] name="x"
            arguments: Literal[561,563] value=10 raw="10"
        alternate: BlockStatement[572,599]
          body: IfStatement[576,596]
            test: CallExpression[580,588]
              callee: Identifier[580,581] name="t"
              arguments: BinaryExpression[582,587] operator="&"
                left: Identifier[582,583] name="i"
                right: Literal[586,587] value=2 raw="2"
            consequent: ExpressionStatement[590,596]
              expression: CallExpression[590,595]
                callee: Identifier[590,591] name="x"
                arguments: Literal[592,594] value=10 raw="10"
      body[9]: ExpressionStatement[601,619]
        expression: CallExpression[601,618]
          callee: MemberExpression[601,609]
            object: Identifier[601,604] name="log"
            property: Identifier[605,609] name="push"
          arguments: Literal[610,617] value="block" raw="\"block\""
      body[10]: IfStatement[621,680]
        test: CallExpression[625,633]
          callee: Identifier[625,626] name="t"
          arguments: BinaryExpression[627,632] operator="&"
            left: Identifier[627,628] name="i"
            right: Literal[631,632] value=1 raw="1"
        consequent: ExpressionStatement[635,641]
          expression: CallExpression[635,640]
            callee: Identifier[635,636] name="x"
            arguments: Literal[637,639] value=11 raw="11"
        alternate: IfStatement[648,680]
          test: SequenceExpression[653,671]
            expressions[0]: CallExpression[653,661]
              callee: Identifier[653,654] name="t"
              arguments: BinaryExpression[655,660] operator="&"
                left: Identifier[655,656] name="i"
                right: Literal[659,660] value=8 raw="8"
            expressions[1]: CallExpression[663,671]
              callee: Identifier[663,664] name="t"
              arguments: BinaryExpression[665,670] operator="&"
                left: Identifier[665,666] name="i"
                right: Literal[669,670] value=2 raw="2"
          consequent: ExpressionStatement[674,680]
            expression: CallExpression[674,679]
              callee: Identifier[674,675] name="x"
              arguments: Literal[676,678] value=11 raw="11"
      body[11]: ExpressionStatement[682,703]
        expression: CallExpression[682,702]
          callee: MemberExpression[682,690]
            object: Identifier[682,685] name="log"
            property: Identifier[686,690] name="push"
          arguments: Literal[691,701] value="sequence" raw="\"sequence\""
  body[4]: ForStatement[706,741]
    init: VariableDeclaration[711,720] kind="var"
      declarations: VariableDeclarator[715,720]
        id: Identifier[715,716] name="i"
        init: Literal[719,720] value=0 raw="0"
    test: BinaryExpression[722,727] operator="<"
      left: Identifier[722,723] name="i"
      right: Literal[726,727] value=4 raw="4"
    update: UpdateExpression[729,732] operator="++"
      argument: Identifier[729,730] name="i"
    body: ExpressionStatement[734,741]
      expression: CallExpression[734,740]
        callee: Identifier[734,737] name="run"
        arguments: Identifier[738,739] name="i"
  body[5]: ExpressionStatement[742,766]
    expression: CallExpression[742,765]
      callee: MemberExpression[742,753]
        object: Identifier[742,749] name="console"
        property: Identifier[750,753] name="log"
      arguments: CallExpression[754,764]
        callee: MemberExpression[754,762]
          object: Identifier[754,757] name="log"
          property: Identifier[758,762] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function x(value) {
  log.push("x" + value);
}
function t(value) {
  log.push(value);
  return value;
}
function run(i) {
  var text = "";
  log.push("run");
  if (t(i & 1)) x(6); else if (t(i & 2)) x(7);
  log.push("different");
  if (t(i & 1)) x(8); else if (t(i & 2)) x(8); else x(9);
  log.push("else");
  if (t(i & 1)) text += "a"; else if (t(i & 2)) text += "a";
  log.push(text);
  if (t(i & 1)) x(10); else {
    if (t(i & 2)) x(10);
  }
  log.push("block");
  if (t(i & 1)) x(11); else if (t(i & 8), t(i & 2)) x(11);
  log.push("sequence");
}
for (var i = 0; i < 4; i++) run(i);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function x(value){log.push("x"+value)}function t(value){log.push(value);return value}function run(i){var text="";log.push("run");if(t(i&1))x(6);else if(t(i&2))x(7);log.push("different");if(t(i&1))x(8);else if(t(i&2))x(8);else x(9);log.push("else");if(t(i&1))text+="a";else if(t(i&2))text+="a";log.push(text);if(t(i&1))x(10);else{if(t(i&2))x(10)}log.push("block");if(t(i&1))x(11);else if(t(i&8),t(i&2))x(11);log.push("sequence")}for(var i=0;i<4;i++)run(i);console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function x(value){log.push("x"+value)}function t(value){return log.push(value),value}function run(i){var text="";log.push("run"),t(i&1)?x(6):t(i&2)&&x(7),log.push("different"),t(i&1)||t(i&2)?x(8):x(9),log.push("else"),t(i&1)?text+="a":t(i&2)&&(text+="a"),log.push(text),(t(i&1)||t(i&2))&&x(10),log.push("block"),t(i&1)?x(11):(t(i&8),t(i&2)&&x(11)),log.push("sequence")}for(var i=0;i<4;i++)run(i);console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var log=[];function x(i){log.push("x"+i)}function t(i){return log.push(i),i}function run(i){var e="";log.push("run"),t(i&1)?x(6):t(i&2)&&x(7),log.push("different"),t(i&1)||t(i&2)?x(8):x(9),log.push("else"),t(i&1)?e+="a":t(i&2)&&(e+="a"),log.push(e),(t(i&1)||t(i&2))&&x(10),log.push("block"),t(i&1)?x(11):(t(i&8),t(i&2)&&x(11)),log.push("sequence")}for(var i=0;i<4;i++)run(i);console.log(log.join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var log=[];function x(value){log.push("x"+value)}function t(value){return log.push(value),value}function run(i){var text="";log.push("run"),t(i&1)?x(6):t(i&2)&&x(7),log.push("different"),t(i&1)||t(i&2)?x(8):x(9),log.push("else"),t(i&1)?text+="a":t(i&2)&&(text+="a"),log.push(text),(t(i&1)||t(i&2))&&x(10),log.push("block"),t(i&1)?x(11):(t(i&8),t(i&2)&&x(11)),log.push("sequence")}for(var i=0;i<4;i++)run(i);console.log(log.join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"toplevel":true}}: code

```
var i=[];function e(e){i.push("x"+e)}function l(e){return i.push(e),e}function t(t){var u="";i.push("run"),l(t&1)?e(6):l(t&2)&&e(7),i.push("different"),l(t&1)||l(t&2)?e(8):e(9),i.push("else"),l(t&1)?u+="a":l(t&2)&&(u+="a"),i.push(u),(l(t&1)||l(t&2))&&e(10),i.push("block"),l(t&1)?e(11):(l(t&8),l(t&2)&&e(11)),i.push("sequence")}for(var u=0;u<4;u++)t(u);console.log(i.join());
```

## prints {"mode":"copy"}: code

```
// A different call, an `else` after the chain or an assignment printing
// in parentheses keeps the chain; a braced `else` or a sequence test joins.
var log = [];
function x(value) {
	log.push("x" + value);
}
function t(value) {
	log.push(value);
	return value;
}
function run(i) {
	var text = "";
	log.push("run");
	if (t(i & 1)) x(6);
	else if (t(i & 2)) x(7);
	log.push("different");
	if (t(i & 1)) x(8);
	else if (t(i & 2)) x(8);
	else x(9);
	log.push("else");
	if (t(i & 1)) text += "a";
	else if (t(i & 2)) text += "a";
	log.push(text);
	if (t(i & 1)) x(10);
	else {
		if (t(i & 2)) x(10);
	}
	log.push("block");
	if (t(i & 1)) x(11);
	else if ((t(i & 8), t(i & 2))) x(11);
	log.push("sequence");
}
for (var i = 0; i < 4; i++) run(i);
console.log(log.join());

```
