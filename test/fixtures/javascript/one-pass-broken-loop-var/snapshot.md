## tokenizes: tokens

```
comment[0,75|2,75|0,2]// name[76,78] :[78,79] for[80,83] ([84,85] var[85,88] name[89,90] =[91,92] num[93,94] ;[94,95] name[96,97] </>/<=/>=[98,99] num[100,101] ;[101,102] name[103,104] ++/--[104,106] )[106,107] {[108,109] break[111,116] name[117,119] ;[119,120] name[122,124] :[124,125] for[126,129] ([130,131] var[131,134] name[135,136] =[137,138] num[139,140] ;[140,141] name[142,143] </>/<=/>=[144,145] num[146,147] ;[147,148] name[149,150] ++/--[150,152] )[152,153] {[154,155] break[158,163] name[164,166] ;[166,167] }[169,170] }[171,172] name[173,180] .[180,181] name[181,184] ([184,185] name[185,186] ,[186,187] name[188,189] )[189,190] ;[190,191] for[192,195] ([196,197] var[197,200] name[201,202] =[203,204] num[205,206] ;[206,207] name[208,209] </>/<=/>=[210,211] num[212,213] ;[213,214] name[215,216] ++/--[216,218] )[218,219] {[220,221] break[223,228] ;[228,229] var[231,234] name[235,236] =[237,238] num[239,240] ,[240,241] name[242,243] ;[243,244] }[245,246] name[247,254] .[254,255] name[255,258] ([258,259] name[259,260] ,[260,261] name[262,263] ,[263,264] name[265,266] )[266,267] ;[267,268] function[269,277] name[278,283] ([283,284] )[284,285] {[286,287] string[289,301|290,300]="use strict" ;[301,302] for[304,307] ([308,309] var[309,312] name[313,314] =[315,316] num[317,318] ;[318,319] name[320,321] </>/<=/>=[322,323] num[324,325] ;[325,326] name[327,328] ++/--[328,330] )[330,331] {[332,333] break[336,341] ;[341,342] var[345,348] name[349,350] ;[350,351] }[353,354] return[356,362] [[363,364] name[364,365] ,[365,366] name[367,368] ][368,369] ;[369,370] }[371,372] name[373,380] .[380,381] name[381,384] ([384,385] name[385,390] ([390,391] )[391,392] )[392,393] ;[393,394] comment[395,468|397,468|395,397]// for[469,472] ([473,474] var[474,477] name[478,479] =[480,481] num[482,483] ;[483,484] name[485,489] ([489,490] )[490,491] ;[491,492] name[493,494] ++/--[494,496] )[496,497] {[498,499] break[501,506] ;[506,507] var[509,512] name[513,514] ;[514,515] }[516,517] function[518,526] name[527,531] ([531,532] )[532,533] {[534,535] name[537,544] .[544,545] name[545,548] ([548,549] string[549,555|550,554]="test" )[555,556] ;[556,557] return[559,565] num[566,567] ;[567,568] }[569,570] name[571,578] .[578,579] name[579,582] ([582,583] name[583,584] ,[584,585] name[586,587] )[587,588] ;[588,589] var[590,593] name[594,595] =[596,597] num[598,599] ;[599,600] for[601,604] ([605,606] var[606,609] name[610,611] =[612,613] num[614,615] ;[615,616] name[617,618] </>/<=/>=[619,620] num[621,622] ;[622,623] name[624,625] ++/--[625,627] )[627,628] {[629,630] break[632,637] ;[637,638] var[640,643] name[644,645] ;[645,646] }[647,648] name[649,656] .[656,657] name[657,660] ([660,661] name[661,662] ,[662,663] name[664,665] )[665,666] ;[666,667] end=668
```

## parses: tree

```
Program[0,668] sourceType="module"
  body[0]: LabeledStatement[76,172]
    label: Identifier[76,78] name="L1"
    body: ForStatement[80,172]
      init: VariableDeclaration[85,94] kind="var"
        declarations: VariableDeclarator[89,94]
          id: Identifier[89,90] name="x"
          init: Literal[93,94] value=0 raw="0"
      test: BinaryExpression[96,101] operator="<"
        left: Identifier[96,97] name="x"
        right: Literal[100,101] value=3 raw="3"
      update: UpdateExpression[103,106] operator="++"
        argument: Identifier[103,104] name="x"
      body: BlockStatement[108,172]
        body[0]: BreakStatement[111,120]
          label: Identifier[117,119] name="L1"
        body[1]: LabeledStatement[122,170]
          label: Identifier[122,124] name="L2"
          body: ForStatement[126,170]
            init: VariableDeclaration[131,140] kind="var"
              declarations: VariableDeclarator[135,140]
                id: Identifier[135,136] name="y"
                init: Literal[139,140] value=0 raw="0"
            test: BinaryExpression[142,147] operator="<"
              left: Identifier[142,143] name="y"
              right: Literal[146,147] value=2 raw="2"
            update: UpdateExpression[149,152] operator="++"
              argument: Identifier[149,150] name="y"
            body: BlockStatement[154,170]
              body: BreakStatement[158,167]
                label: Identifier[164,166] name="L2"
  body[1]: ExpressionStatement[173,191]
    expression: CallExpression[173,190]
      callee: MemberExpression[173,184]
        object: Identifier[173,180] name="console"
        property: Identifier[181,184] name="log"
      arguments[0]: Identifier[185,186] name="x"
      arguments[1]: Identifier[188,189] name="y"
  body[2]: ForStatement[192,246]
    init: VariableDeclaration[197,206] kind="var"
      declarations: VariableDeclarator[201,206]
        id: Identifier[201,202] name="a"
        init: Literal[205,206] value=0 raw="0"
    test: BinaryExpression[208,213] operator="<"
      left: Identifier[208,209] name="a"
      right: Literal[212,213] value=3 raw="3"
    update: UpdateExpression[215,218] operator="++"
      argument: Identifier[215,216] name="a"
    body: BlockStatement[220,246]
      body[0]: BreakStatement[223,229]
      body[1]: VariableDeclaration[231,244] kind="var"
        declarations[0]: VariableDeclarator[235,240]
          id: Identifier[235,236] name="b"
          init: Literal[239,240] value=5 raw="5"
        declarations[1]: VariableDeclarator[242,243]
          id: Identifier[242,243] name="c"
  body[3]: ExpressionStatement[247,268]
    expression: CallExpression[247,267]
      callee: MemberExpression[247,258]
        object: Identifier[247,254] name="console"
        property: Identifier[255,258] name="log"
      arguments[0]: Identifier[259,260] name="a"
      arguments[1]: Identifier[262,263] name="b"
      arguments[2]: Identifier[265,266] name="c"
  body[4]: FunctionDeclaration[269,372]
    id: Identifier[278,283] name="inner"
    body: BlockStatement[286,372]
      body[0]: ExpressionStatement[289,302] directive="use strict"
        expression: Literal[289,301] value="use strict" raw="\"use strict\""
      body[1]: ForStatement[304,354]
        init: VariableDeclaration[309,318] kind="var"
          declarations: VariableDeclarator[313,318]
            id: Identifier[313,314] name="i"
            init: Literal[317,318] value=1 raw="1"
        test: BinaryExpression[320,325] operator="<"
          left: Identifier[320,321] name="i"
          right: Literal[324,325] value=3 raw="3"
        update: UpdateExpression[327,330] operator="++"
          argument: Identifier[327,328] name="i"
        body: BlockStatement[332,354]
          body[0]: BreakStatement[336,342]
          body[1]: VariableDeclaration[345,351] kind="var"
            declarations: VariableDeclarator[349,350]
              id: Identifier[349,350] name="j"
      body[2]: ReturnStatement[356,370]
        argument: ArrayExpression[363,369]
          elements[0]: Identifier[364,365] name="i"
          elements[1]: Identifier[367,368] name="j"
  body[5]: ExpressionStatement[373,394]
    expression: CallExpression[373,393]
      callee: MemberExpression[373,384]
        object: Identifier[373,380] name="console"
        property: Identifier[381,384] name="log"
      arguments: CallExpression[385,392]
        callee: Identifier[385,390] name="inner"
  body[6]: ForStatement[469,517]
    init: VariableDeclaration[474,483] kind="var"
      declarations: VariableDeclarator[478,483]
        id: Identifier[478,479] name="p"
        init: Literal[482,483] value=0 raw="0"
    test: CallExpression[485,491]
      callee: Identifier[485,489] name="test"
    update: UpdateExpression[493,496] operator="++"
      argument: Identifier[493,494] name="p"
    body: BlockStatement[498,517]
      body[0]: BreakStatement[501,507]
      body[1]: VariableDeclaration[509,515] kind="var"
        declarations: VariableDeclarator[513,514]
          id: Identifier[513,514] name="q"
  body[7]: FunctionDeclaration[518,570]
    id: Identifier[527,531] name="test"
    body: BlockStatement[534,570]
      body[0]: ExpressionStatement[537,557]
        expression: CallExpression[537,556]
          callee: MemberExpression[537,548]
            object: Identifier[537,544] name="console"
            property: Identifier[545,548] name="log"
          arguments: Literal[549,555] value="test" raw="\"test\""
      body[1]: ReturnStatement[559,568]
        argument: Literal[566,567] value=1 raw="1"
  body[8]: ExpressionStatement[571,589]
    expression: CallExpression[571,588]
      callee: MemberExpression[571,582]
        object: Identifier[571,578] name="console"
        property: Identifier[579,582] name="log"
      arguments[0]: Identifier[583,584] name="p"
      arguments[1]: Identifier[586,587] name="q"
  body[9]: VariableDeclaration[590,600] kind="var"
    declarations: VariableDeclarator[594,599]
      id: Identifier[594,595] name="r"
      init: Literal[598,599] value=7 raw="7"
  body[10]: ForStatement[601,648]
    init: VariableDeclaration[606,615] kind="var"
      declarations: VariableDeclarator[610,615]
        id: Identifier[610,611] name="s"
        init: Literal[614,615] value=0 raw="0"
    test: BinaryExpression[617,622] operator="<"
      left: Identifier[617,618] name="s"
      right: Literal[621,622] value=3 raw="3"
    update: UpdateExpression[624,627] operator="++"
      argument: Identifier[624,625] name="s"
    body: BlockStatement[629,648]
      body[0]: BreakStatement[632,638]
      body[1]: VariableDeclaration[640,646] kind="var"
        declarations: VariableDeclarator[644,645]
          id: Identifier[644,645] name="r"
  body[11]: ExpressionStatement[649,667]
    expression: CallExpression[649,666]
      callee: MemberExpression[649,660]
        object: Identifier[649,656] name="console"
        property: Identifier[657,660] name="log"
      arguments[0]: Identifier[661,662] name="r"
      arguments[1]: Identifier[664,665] name="s"
```

## prints {"mode":"beautify"}: code

```
L1: for (var x = 0; x < 3; x++) {
  break L1;
  L2: for (var y = 0; y < 2; y++) {
    break L2;
  }
}
console.log(x, y);
for (var a = 0; a < 3; a++) {
  break;
  var b = 5, c;
}
console.log(a, b, c);
function inner() {
  "use strict";
  for (var i = 1; i < 3; i++) {
    break;
    var j;
  }
  return [i, j];
}
console.log(inner());
for (var p = 0; test(); p++) {
  break;
  var q;
}
function test() {
  console.log("test");
  return 1;
}
console.log(p, q);
var r = 7;
for (var s = 0; s < 3; s++) {
  break;
  var r;
}
console.log(r, s);
```

## prints {"mode":"minify"}: code

```
L1:for(var x=0;x<3;x++){break L1;L2:for(var y=0;y<2;y++){break L2}}console.log(x,y);for(var a=0;a<3;a++){break;var b=5,c}console.log(a,b,c);function inner(){"use strict";for(var i=1;i<3;i++){break;var j}return[i,j]}console.log(inner());for(var p=0;test();p++){break;var q}function test(){console.log("test");return 1}console.log(p,q);var r=7;for(var s=0;s<3;s++){break;var r}console.log(r,s);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
for(var x=0;x<3;x++){break;var y}console.log(x,y);for(var a=0;a<3;a++){break;var b,c}console.log(a,b,c),console.log(function(){"use strict";for(var i=1;i<3;i++){break;var j}return[i,j]}());for(var p=0;console.log("test"),1;p++){break;var q}console.log(p,q);for(var s=0;s<3;s++)break;console.log(7,s);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
for(var x=0;x<3;x++){break;var y}console.log(x,y);for(var a=0;a<3;a++){break;var b,c}console.log(a,b,c);function inner(){"use strict";for(var i=1;i<3;i++){break;var j}return[i,j]}console.log(inner());for(var p=0;test();p++){break;var q}function test(){return console.log("test"),1}console.log(p,q);for(var r=7,s=0;s<3;s++){break;var r}console.log(r,s);
```

## prints {"mode":"copy"}: code

```
// A loop leaving at once declares what its body declares past the `break`.
L1: for (var x = 0; x < 3; x++) {
	break L1;
	L2: for (var y = 0; y < 2; y++) {
		break L2;
	}
}
console.log(x, y);
for (var a = 0; a < 3; a++) {
	break;
	var b = 5, c;
}
console.log(a, b, c);
function inner() {
	"use strict";
	for (var i = 1; i < 3; i++) {
		break;
		var j;
	}
	return [i, j];
}
console.log(inner());
// A test running code, or a name declared elsewhere too, keeps the loop.
for (var p = 0; test(); p++) {
	break;
	var q;
}
function test() {
	console.log("test");
	return 1;
}
console.log(p, q);
var r = 7;
for (var s = 0; s < 3; s++) {
	break;
	var r;
}
console.log(r, s);

```
