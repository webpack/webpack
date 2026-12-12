## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] [[8,9] ][9,10] ;[10,11] var[12,15] name[16,17] =[18,19] {[20,21] name[23,24] :[24,25] function[26,34] ([35,36] )[36,37] {[38,39] return[42,48] this[49,53] ==/!=/===/!==[54,57] name[58,59] ?[60,61] string[62,65|63,64]="a" :[66,67] string[68,75|69,74]="other" ;[75,76] }[78,79] }[80,81] ;[81,82] function[83,91] name[92,93] ([93,94] )[94,95] {[96,97] name[99,100] .[100,101] name[101,105] ([105,106] string[106,109|107,108]="h" )[109,110] ;[110,111] }[112,113] function[114,122] name[123,125] ([125,126] )[126,127] {[128,129] var[131,134] name[135,136] ;[136,137] ([139,140] name[140,141] =[142,143] ([144,145] name[145,146] ([146,147] )[147,148] ,[148,149] num[150,151] )[151,152] )[152,153] ,[153,154] name[155,156] .[156,157] name[157,161] ([161,162] string[162,165|163,164]="x" )[165,166] ;[166,167] }[168,169] function[170,178] name[179,181] ([181,182] name[182,183] )[183,184] {[185,186] var[188,191] name[192,193] ;[193,194] return[196,202] num[203,204] +/-[205,206] ([207,208] name[208,209] =[210,211] ([212,213] name[213,214] ([214,215] )[215,216] ,[216,217] name[218,219] )[219,220] )[220,221] ;[221,222] }[223,224] function[225,233] name[234,236] ([236,237] name[237,238] )[238,239] {[240,241] var[243,246] name[247,248] ;[248,249] if[251,253] ([254,255] ([255,256] name[256,257] =[258,259] ([260,261] name[261,262] ([262,263] )[263,264] ,[264,265] name[266,267] )[267,268] )[268,269] )[269,270] return[271,277] string[278,281|279,280]="t" ;[281,282] return[284,290] string[291,294|292,293]="f" ;[294,295] }[296,297] function[298,306] name[307,309] ([309,310] name[310,311] )[311,312] {[313,314] var[316,319] name[320,321] ;[321,322] return[324,330] ([331,332] name[332,333] =[334,335] ([336,337] name[337,338] ,[338,339] name[340,341] .[341,342] name[342,343] )[343,344] )[344,345] ([345,346] )[346,347] ;[347,348] }[349,350] function[351,359] name[360,362] ([362,363] name[363,364] ,[364,365] name[366,370] ,[370,371] name[372,376] )[376,377] {[378,379] var[381,384] name[385,386] ;[386,387] if[389,391] ([392,393] ([393,394] name[394,395] =[396,397] ([398,399] name[399,400] ,[400,401] name[402,406] )[406,407] )[407,408] )[408,409] name[410,414] ([414,415] num[415,416] )[416,417] ;[417,418] else[420,424] name[425,429] ([429,430] num[430,431] )[431,432] ;[432,433] }[434,435] function[436,444] name[445,447] ([447,448] name[448,449] ,[449,450] name[451,455] )[455,456] {[457,458] var[460,463] name[464,465] ;[465,466] return[468,474] ([475,476] name[476,477] =[478,479] ([480,481] name[481,482] ,[482,483] name[484,488] )[488,489] )[489,490] ?[491,492] string[493,496|494,495]="y" :[497,498] string[499,502|500,501]="n" ;[502,503] }[504,505] function[506,514] name[515,517] ([517,518] )[518,519] {[520,521] var[523,526] name[527,528] ;[528,529] name[531,532] =[533,534] ([535,536] function[536,544] ([545,546] )[546,547] {[548,549] name[552,553] .[553,554] name[554,558] ([558,559] string[559,563|560,562]="fn" )[563,564] ;[564,565] }[567,568] )[568,569] ([569,570] )[570,571] ;[571,572] }[573,574] name[575,577] ([577,578] )[578,579] ;[579,580] name[581,588] .[588,589] name[589,592] ([592,593] name[593,595] ([595,596] num[596,597] )[597,598] ,[598,599] name[600,602] ([602,603] num[603,604] )[604,605] ,[605,606] name[607,609] ([609,610] num[610,611] )[611,612] ,[612,613] name[614,616] ([616,617] num[617,618] )[618,619] ,[619,620] name[621,623] ([623,624] num[624,625] ,[625,626] num[627,628] )[628,629] ,[629,630] name[631,633] ([633,634] num[634,635] ,[635,636] num[637,638] )[638,639] )[639,640] ;[640,641] name[642,644] ([644,645] num[645,646] ,[646,647] num[648,649] ,[649,650] function[651,659] ([660,661] name[661,662] )[662,663] {[664,665] name[667,668] .[668,669] name[669,673] ([673,674] string[674,677|675,676]="s" +/-[678,679] name[680,681] )[681,682] ;[682,683] }[684,685] )[685,686] ;[686,687] name[688,690] ([690,691] )[691,692] ;[692,693] name[694,701] .[701,702] name[702,705] ([705,706] name[706,707] .[707,708] name[708,712] ([712,713] )[713,714] )[714,715] ;[715,716] end=717
```

## parses: tree

```
Program[0,717] sourceType="module"
  body[0]: VariableDeclaration[0,11] kind="var"
    declarations: VariableDeclarator[4,10]
      id: Identifier[4,5] name="e"
      init: ArrayExpression[8,10]
  body[1]: VariableDeclaration[12,82] kind="var"
    declarations: VariableDeclarator[16,81]
      id: Identifier[16,17] name="a"
      init: ObjectExpression[20,81]
        properties: Property[23,79] kind="init"
          key: Identifier[23,24] name="b"
          value: FunctionExpression[26,79]
            body: BlockStatement[38,79]
              body: ReturnStatement[42,76]
                argument: ConditionalExpression[49,75]
                  test: BinaryExpression[49,59] operator="==="
                    left: ThisExpression[49,53]
                    right: Identifier[58,59] name="a"
                  consequent: Literal[62,65] value="a" raw="\"a\""
                  alternate: Literal[68,75] value="other" raw="\"other\""
  body[2]: FunctionDeclaration[83,113]
    id: Identifier[92,93] name="h"
    body: BlockStatement[96,113]
      body: ExpressionStatement[99,111]
        expression: CallExpression[99,110]
          callee: MemberExpression[99,105]
            object: Identifier[99,100] name="e"
            property: Identifier[101,105] name="push"
          arguments: Literal[106,109] value="h" raw="\"h\""
  body[3]: FunctionDeclaration[114,169]
    id: Identifier[123,125] name="f1"
    body: BlockStatement[128,169]
      body[0]: VariableDeclaration[131,137] kind="var"
        declarations: VariableDeclarator[135,136]
          id: Identifier[135,136] name="t"
      body[1]: ExpressionStatement[139,167]
        expression: SequenceExpression[139,166]
          expressions[0]: AssignmentExpression[140,152] operator="="
            left: Identifier[140,141] name="t"
            right: SequenceExpression[145,151]
              expressions[0]: CallExpression[145,148]
                callee: Identifier[145,146] name="h"
              expressions[1]: Literal[150,151] value=1 raw="1"
          expressions[1]: CallExpression[155,166]
            callee: MemberExpression[155,161]
              object: Identifier[155,156] name="e"
              property: Identifier[157,161] name="push"
            arguments: Literal[162,165] value="x" raw="\"x\""
  body[4]: FunctionDeclaration[170,224]
    id: Identifier[179,181] name="f2"
    params: Identifier[182,183] name="v"
    body: BlockStatement[185,224]
      body[0]: VariableDeclaration[188,194] kind="var"
        declarations: VariableDeclarator[192,193]
          id: Identifier[192,193] name="t"
      body[1]: ReturnStatement[196,222]
        argument: BinaryExpression[203,221] operator="+"
          left: Literal[203,204] value=1 raw="1"
          right: AssignmentExpression[208,220] operator="="
            left: Identifier[208,209] name="t"
            right: SequenceExpression[213,219]
              expressions[0]: CallExpression[213,216]
                callee: Identifier[213,214] name="h"
              expressions[1]: Identifier[218,219] name="v"
  body[5]: FunctionDeclaration[225,297]
    id: Identifier[234,236] name="f3"
    params: Identifier[237,238] name="v"
    body: BlockStatement[240,297]
      body[0]: VariableDeclaration[243,249] kind="var"
        declarations: VariableDeclarator[247,248]
          id: Identifier[247,248] name="t"
      body[1]: IfStatement[251,282]
        test: AssignmentExpression[256,268] operator="="
          left: Identifier[256,257] name="t"
          right: SequenceExpression[261,267]
            expressions[0]: CallExpression[261,264]
              callee: Identifier[261,262] name="h"
            expressions[1]: Identifier[266,267] name="v"
        consequent: ReturnStatement[271,282]
          argument: Literal[278,281] value="t" raw="\"t\""
      body[2]: ReturnStatement[284,295]
        argument: Literal[291,294] value="f" raw="\"f\""
  body[6]: FunctionDeclaration[298,350]
    id: Identifier[307,309] name="f4"
    params: Identifier[310,311] name="o"
    body: BlockStatement[313,350]
      body[0]: VariableDeclaration[316,322] kind="var"
        declarations: VariableDeclarator[320,321]
          id: Identifier[320,321] name="t"
      body[1]: ReturnStatement[324,348]
        argument: CallExpression[331,347]
          callee: AssignmentExpression[332,344] operator="="
            left: Identifier[332,333] name="t"
            right: SequenceExpression[337,343]
              expressions[0]: Identifier[337,338] name="o"
              expressions[1]: MemberExpression[340,343]
                object: Identifier[340,341] name="a"
                property: Identifier[342,343] name="b"
  body[7]: FunctionDeclaration[351,435]
    id: Identifier[360,362] name="f5"
    params[0]: Identifier[363,364] name="o"
    params[1]: Identifier[366,370] name="flag"
    params[2]: Identifier[372,376] name="step"
    body: BlockStatement[378,435]
      body[0]: VariableDeclaration[381,387] kind="var"
        declarations: VariableDeclarator[385,386]
          id: Identifier[385,386] name="t"
      body[1]: IfStatement[389,433]
        test: AssignmentExpression[394,407] operator="="
          left: Identifier[394,395] name="t"
          right: SequenceExpression[399,406]
            expressions[0]: Identifier[399,400] name="o"
            expressions[1]: Identifier[402,406] name="flag"
        consequent: ExpressionStatement[410,418]
          expression: CallExpression[410,417]
            callee: Identifier[410,414] name="step"
            arguments: Literal[415,416] value=1 raw="1"
        alternate: ExpressionStatement[425,433]
          expression: CallExpression[425,432]
            callee: Identifier[425,429] name="step"
            arguments: Literal[430,431] value=2 raw="2"
  body[8]: FunctionDeclaration[436,505]
    id: Identifier[445,447] name="f6"
    params[0]: Identifier[448,449] name="o"
    params[1]: Identifier[451,455] name="flag"
    body: BlockStatement[457,505]
      body[0]: VariableDeclaration[460,466] kind="var"
        declarations: VariableDeclarator[464,465]
          id: Identifier[464,465] name="t"
      body[1]: ReturnStatement[468,503]
        argument: ConditionalExpression[475,502]
          test: AssignmentExpression[476,489] operator="="
            left: Identifier[476,477] name="t"
            right: SequenceExpression[481,488]
              expressions[0]: Identifier[481,482] name="o"
              expressions[1]: Identifier[484,488] name="flag"
          consequent: Literal[493,496] value="y" raw="\"y\""
          alternate: Literal[499,502] value="n" raw="\"n\""
  body[9]: FunctionDeclaration[506,574]
    id: Identifier[515,517] name="f7"
    body: BlockStatement[520,574]
      body[0]: VariableDeclaration[523,529] kind="var"
        declarations: VariableDeclarator[527,528]
          id: Identifier[527,528] name="t"
      body[1]: ExpressionStatement[531,572]
        expression: AssignmentExpression[531,571] operator="="
          left: Identifier[531,532] name="t"
          right: CallExpression[535,571]
            callee: FunctionExpression[536,568]
              body: BlockStatement[548,568]
                body: ExpressionStatement[552,565]
                  expression: CallExpression[552,564]
                    callee: MemberExpression[552,558]
                      object: Identifier[552,553] name="e"
                      property: Identifier[554,558] name="push"
                    arguments: Literal[559,563] value="fn" raw="\"fn\""
  body[10]: ExpressionStatement[575,580]
    expression: CallExpression[575,579]
      callee: Identifier[575,577] name="f1"
  body[11]: ExpressionStatement[581,641]
    expression: CallExpression[581,640]
      callee: MemberExpression[581,592]
        object: Identifier[581,588] name="console"
        property: Identifier[589,592] name="log"
      arguments[0]: CallExpression[593,598]
        callee: Identifier[593,595] name="f2"
        arguments: Literal[596,597] value=2 raw="2"
      arguments[1]: CallExpression[600,605]
        callee: Identifier[600,602] name="f3"
        arguments: Literal[603,604] value=0 raw="0"
      arguments[2]: CallExpression[607,612]
        callee: Identifier[607,609] name="f3"
        arguments: Literal[610,611] value=1 raw="1"
      arguments[3]: CallExpression[614,619]
        callee: Identifier[614,616] name="f4"
        arguments: Literal[617,618] value=1 raw="1"
      arguments[4]: CallExpression[621,629]
        callee: Identifier[621,623] name="f6"
        arguments[0]: Literal[624,625] value=1 raw="1"
        arguments[1]: Literal[627,628] value=0 raw="0"
      arguments[5]: CallExpression[631,639]
        callee: Identifier[631,633] name="f6"
        arguments[0]: Literal[634,635] value=1 raw="1"
        arguments[1]: Literal[637,638] value=1 raw="1"
  body[12]: ExpressionStatement[642,687]
    expression: CallExpression[642,686]
      callee: Identifier[642,644] name="f5"
      arguments[0]: Literal[645,646] value=1 raw="1"
      arguments[1]: Literal[648,649] value=0 raw="0"
      arguments[2]: FunctionExpression[651,685]
        params: Identifier[661,662] name="v"
        body: BlockStatement[664,685]
          body: ExpressionStatement[667,683]
            expression: CallExpression[667,682]
              callee: MemberExpression[667,673]
                object: Identifier[667,668] name="e"
                property: Identifier[669,673] name="push"
              arguments: BinaryExpression[674,681] operator="+"
                left: Literal[674,677] value="s" raw="\"s\""
                right: Identifier[680,681] name="v"
  body[13]: ExpressionStatement[688,693]
    expression: CallExpression[688,692]
      callee: Identifier[688,690] name="f7"
  body[14]: ExpressionStatement[694,716]
    expression: CallExpression[694,715]
      callee: MemberExpression[694,705]
        object: Identifier[694,701] name="console"
        property: Identifier[702,705] name="log"
      arguments: CallExpression[706,714]
        callee: MemberExpression[706,712]
          object: Identifier[706,707] name="e"
          property: Identifier[708,712] name="join"
```

## prints {"mode":"beautify"}: code

```
var e = [];
var a =
  {
    b: function() {
      return this === a ? "a" : "other";
    }
  };
function h() {
  e.push("h");
}
function f1() {
  var t;
  t = (h(), 1), e.push("x");
}
function f2(v) {
  var t;
  return 1 + (t = (h(), v));
}
function f3(v) {
  var t;
  if (t = (h(), v)) return "t";
  return "f";
}
function f4(o) {
  var t;
  return (t = (o, a.b))();
}
function f5(o, flag, step) {
  var t;
  if (t = (o, flag)) step(1); else step(2);
}
function f6(o, flag) {
  var t;
  return (t = (o, flag)) ? "y" : "n";
}
function f7() {
  var t;
  t =
    function() {
      e.push("fn");
    }();
}
f1();
console.log(f2(2), f3(0), f3(1), f4(1), f6(1, 0), f6(1, 1));
f5(
  1,
  0,
  function(v) {
    e.push("s" + v);
  }
);
f7();
console.log(e.join());
```

## prints {"mode":"minify"}: code

```
var e=[];var a={b:function(){return this===a?"a":"other"}};function h(){e.push("h")}function f1(){var t;t=(h(),1),e.push("x")}function f2(v){var t;return 1+(t=(h(),v))}function f3(v){var t;if(t=(h(),v))return"t";return"f"}function f4(o){var t;return(t=(o,a.b))()}function f5(o,flag,step){var t;if(t=(o,flag))step(1);else step(2)}function f6(o,flag){var t;return(t=(o,flag))?"y":"n"}function f7(){var t;t=function(){e.push("fn")}()}f1();console.log(f2(2),f3(0),f3(1),f4(1),f6(1,0),f6(1,1));f5(1,0,function(v){e.push("s"+v)});f7();console.log(e.join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var e=[],a={b:function(){return this===a?"a":"other"}};function h(){e.push("h")}function f3(v){return(h(),v)?"t":"f"}function f6(o,flag){return flag?"y":"n"}h(),e.push("x"),console.log(1+(h(),2),f3(0),f3(1),(0,a.b)(),f6(1,0),f6(1,1)),function(step){step(2)}(function(v){e.push("s"+v)}),e.push("fn"),console.log(e.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var e=[],a={b:function(){return this===a?"a":"other"}};function h(){e.push("h")}function f1(){h(),e.push("x")}function f2(v){return 1+(h(),v)}function f3(v){return(h(),v)?"t":"f"}function f4(o){return(0,a.b)()}function f5(o,flag,step){step(flag?1:2)}function f6(o,flag){return flag?"y":"n"}function f7(){e.push("fn")}f1(),console.log(f2(2),f3(0),f3(1),f4(1),f6(1,0),f6(1,1)),f5(1,0,function(v){e.push("s"+v)}),f7(),console.log(e.join());
```

## prints {"mode":"copy"}: code

```
var e = [];
var a = {
	b: function () {
		return this === a ? "a" : "other";
	}
};
function h() {
	e.push("h");
}
function f1() {
	var t;
	(t = (h(), 1)), e.push("x");
}
function f2(v) {
	var t;
	return 1 + (t = (h(), v));
}
function f3(v) {
	var t;
	if ((t = (h(), v))) return "t";
	return "f";
}
function f4(o) {
	var t;
	return (t = (o, a.b))();
}
function f5(o, flag, step) {
	var t;
	if ((t = (o, flag))) step(1);
	else step(2);
}
function f6(o, flag) {
	var t;
	return (t = (o, flag)) ? "y" : "n";
}
function f7() {
	var t;
	t = (function () {
		e.push("fn");
	})();
}
f1();
console.log(f2(2), f3(0), f3(1), f4(1), f6(1, 0), f6(1, 1));
f5(1, 0, function (v) {
	e.push("s" + v);
});
f7();
console.log(e.join());

```
