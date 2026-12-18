## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,26] ([26,27] name[27,32] )[32,33] {[34,35] name[37,40] .[40,41] name[41,45] ([45,46] name[46,51] )[51,52] ;[52,53] return[55,61] name[62,67] ;[67,68] }[69,70] function[71,79] name[80,83] ([83,84] name[84,89] )[89,90] {[91,92] comment[94,156|96,156|94,96]// function[158,166] name[167,173] ([173,174] )[174,175] {[176,177] return[180,186] string[187,192|188,191]="var" ;[192,193] }[195,196] var[198,201] name[202,211] =[212,213] name[214,220] ;[220,221] name[223,226] ([226,227] name[227,233] ([233,234] )[234,235] )[235,236] ;[236,237] comment[239,307|241,307|239,241]// var[309,312] name[313,322] ;[322,323] function[325,333] name[334,347] ([347,348] )[348,349] {[350,351] return[354,360] string[361,366|362,365]="set" ;[366,367] }[369,370] name[372,381] =[382,383] name[384,397] ;[397,398] name[400,403] ([403,404] name[404,417] ([417,418] )[418,419] )[419,420] ;[420,421] comment[423,460|425,460|423,425]// function[462,470] name[471,482] ([482,483] )[483,484] {[485,486] return[489,495] string[496,502|497,501]="read" ;[502,503] }[505,506] var[508,511] name[512,520] =[521,522] name[523,534] ;[534,535] if[537,539] ([540,541] name[541,546] )[546,547] name[548,556] =[557,558] null[559,563] ;[563,564] name[566,569] ([569,570] name[570,578] ==/!=/===/!==[579,582] name[583,594] )[594,595] ;[595,596] comment[598,639|600,639|598,600]// function[641,649] name[650,655] ([655,656] )[656,657] {[658,659] return[662,668] string[669,676|670,675]="twice" ;[676,677] }[679,680] var[682,685] name[686,691] =[692,693] name[694,699] ;[699,700] var[702,705] name[706,712] =[713,714] name[715,720] ;[720,721] comment[723,752|725,752|723,725]// function[754,762] name[763,770] ([770,771] )[771,772] {[773,774] return[777,783] string[784,791|785,790]="param" ;[791,792] }[794,795] name[797,802] =[803,804] name[805,812] ;[812,813] name[815,818] ([818,819] name[819,826] ([826,827] )[827,828] )[828,829] ;[829,830] comment[832,863|834,863|832,834]// function[865,873] name[874,880] ([880,881] )[881,882] {[883,884] return[887,893] string[894,902|895,901]="called" ;[902,903] }[905,906] name[908,911] ([911,912] name[912,918] ([918,919] )[919,920] )[920,921] ;[921,922] name[924,927] ([927,928] name[928,934] ([934,935] )[935,936] )[936,937] ;[937,938] comment[940,993|942,993|940,942]// var[995,998] name[999,1004] =[1005,1006] name[1007,1011] ;[1011,1012] name[1014,1017] ([1017,1018] typeof[1018,1024] name[1025,1030] )[1030,1031] ;[1031,1032] var[1034,1037] name[1038,1042] =[1043,1044] function[1045,1053] ([1054,1055] )[1055,1056] {[1057,1058] return[1061,1067] string[1068,1074|1069,1073]="late" ;[1074,1075] }[1077,1078] ;[1078,1079] name[1081,1084] ([1084,1085] name[1085,1089] ([1089,1090] )[1090,1091] )[1091,1092] ;[1092,1093] return[1095,1101] name[1102,1107] ==/!=/===/!==[1108,1111] name[1112,1119] ;[1119,1120] }[1121,1122] name[1123,1126] .[1126,1127] name[1127,1131] ([1131,1132] name[1132,1135] ([1135,1136] num[1136,1137] )[1137,1138] )[1138,1139] ;[1139,1140] name[1141,1148] .[1148,1149] name[1149,1152] ([1152,1153] name[1153,1156] .[1156,1157] name[1157,1161] ([1161,1162] string[1162,1165|1163,1164]="," )[1165,1166] )[1166,1167] ;[1167,1168] end=1169
```

## parses: tree

```
Program[0,1169] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,70]
    id: Identifier[23,26] name="use"
    params: Identifier[27,32] name="value"
    body: BlockStatement[34,70]
      body[0]: ExpressionStatement[37,53]
        expression: CallExpression[37,52]
          callee: MemberExpression[37,45]
            object: Identifier[37,40] name="log"
            property: Identifier[41,45] name="push"
          arguments: Identifier[46,51] name="value"
      body[1]: ReturnStatement[55,68]
        argument: Identifier[62,67] name="value"
  body[2]: FunctionDeclaration[71,1122]
    id: Identifier[80,83] name="run"
    params: Identifier[84,89] name="param"
    body: BlockStatement[91,1122]
      body[0]: FunctionDeclaration[158,196]
        id: Identifier[167,173] name="viaVar"
        body: BlockStatement[176,196]
          body: ReturnStatement[180,193]
            argument: Literal[187,192] value="var" raw="\"var\""
      body[1]: VariableDeclaration[198,221] kind="var"
        declarations: VariableDeclarator[202,220]
          id: Identifier[202,211] name="unusedVar"
          init: Identifier[214,220] name="viaVar"
      body[2]: ExpressionStatement[223,237]
        expression: CallExpression[223,236]
          callee: Identifier[223,226] name="use"
          arguments: CallExpression[227,235]
            callee: Identifier[227,233] name="viaVar"
      body[3]: VariableDeclaration[309,323] kind="var"
        declarations: VariableDeclarator[313,322]
          id: Identifier[313,322] name="unusedSet"
      body[4]: FunctionDeclaration[325,370]
        id: Identifier[334,347] name="viaAssignment"
        body: BlockStatement[350,370]
          body: ReturnStatement[354,367]
            argument: Literal[361,366] value="set" raw="\"set\""
      body[5]: ExpressionStatement[372,398]
        expression: AssignmentExpression[372,397] operator="="
          left: Identifier[372,381] name="unusedSet"
          right: Identifier[384,397] name="viaAssignment"
      body[6]: ExpressionStatement[400,421]
        expression: CallExpression[400,420]
          callee: Identifier[400,403] name="use"
          arguments: CallExpression[404,419]
            callee: Identifier[404,417] name="viaAssignment"
      body[7]: FunctionDeclaration[462,506]
        id: Identifier[471,482] name="viaReadName"
        body: BlockStatement[485,506]
          body: ReturnStatement[489,503]
            argument: Literal[496,502] value="read" raw="\"read\""
      body[8]: VariableDeclaration[508,535] kind="var"
        declarations: VariableDeclarator[512,534]
          id: Identifier[512,520] name="readName"
          init: Identifier[523,534] name="viaReadName"
      body[9]: IfStatement[537,564]
        test: Identifier[541,546] name="param"
        consequent: ExpressionStatement[548,564]
          expression: AssignmentExpression[548,563] operator="="
            left: Identifier[548,556] name="readName"
            right: Literal[559,563] raw="null"
      body[10]: ExpressionStatement[566,596]
        expression: CallExpression[566,595]
          callee: Identifier[566,569] name="use"
          arguments: BinaryExpression[570,594] operator="==="
            left: Identifier[570,578] name="readName"
            right: Identifier[583,594] name="viaReadName"
      body[11]: FunctionDeclaration[641,680]
        id: Identifier[650,655] name="twice"
        body: BlockStatement[658,680]
          body: ReturnStatement[662,677]
            argument: Literal[669,676] value="twice" raw="\"twice\""
      body[12]: VariableDeclaration[682,700] kind="var"
        declarations: VariableDeclarator[686,699]
          id: Identifier[686,691] name="first"
          init: Identifier[694,699] name="twice"
      body[13]: VariableDeclaration[702,721] kind="var"
        declarations: VariableDeclarator[706,720]
          id: Identifier[706,712] name="second"
          init: Identifier[715,720] name="twice"
      body[14]: FunctionDeclaration[754,795]
        id: Identifier[763,770] name="toParam"
        body: BlockStatement[773,795]
          body: ReturnStatement[777,792]
            argument: Literal[784,791] value="param" raw="\"param\""
      body[15]: ExpressionStatement[797,813]
        expression: AssignmentExpression[797,812] operator="="
          left: Identifier[797,802] name="param"
          right: Identifier[805,812] name="toParam"
      body[16]: ExpressionStatement[815,830]
        expression: CallExpression[815,829]
          callee: Identifier[815,818] name="use"
          arguments: CallExpression[819,828]
            callee: Identifier[819,826] name="toParam"
      body[17]: FunctionDeclaration[865,906]
        id: Identifier[874,880] name="called"
        body: BlockStatement[883,906]
          body: ReturnStatement[887,903]
            argument: Literal[894,902] value="called" raw="\"called\""
      body[18]: ExpressionStatement[908,922]
        expression: CallExpression[908,921]
          callee: Identifier[908,911] name="use"
          arguments: CallExpression[912,920]
            callee: Identifier[912,918] name="called"
      body[19]: ExpressionStatement[924,938]
        expression: CallExpression[924,937]
          callee: Identifier[924,927] name="use"
          arguments: CallExpression[928,936]
            callee: Identifier[928,934] name="called"
      body[20]: VariableDeclaration[995,1012] kind="var"
        declarations: VariableDeclarator[999,1011]
          id: Identifier[999,1004] name="early"
          init: Identifier[1007,1011] name="late"
      body[21]: ExpressionStatement[1014,1032]
        expression: CallExpression[1014,1031]
          callee: Identifier[1014,1017] name="use"
          arguments: UnaryExpression[1018,1030] prefix operator="typeof"
            argument: Identifier[1025,1030] name="early"
      body[22]: VariableDeclaration[1034,1079] kind="var"
        declarations: VariableDeclarator[1038,1078]
          id: Identifier[1038,1042] name="late"
          init: FunctionExpression[1045,1078]
            body: BlockStatement[1057,1078]
              body: ReturnStatement[1061,1075]
                argument: Literal[1068,1074] value="late" raw="\"late\""
      body[23]: ExpressionStatement[1081,1093]
        expression: CallExpression[1081,1092]
          callee: Identifier[1081,1084] name="use"
          arguments: CallExpression[1085,1091]
            callee: Identifier[1085,1089] name="late"
      body[24]: ReturnStatement[1095,1120]
        argument: BinaryExpression[1102,1119] operator="==="
          left: Identifier[1102,1107] name="param"
          right: Identifier[1112,1119] name="toParam"
  body[3]: ExpressionStatement[1123,1140]
    expression: CallExpression[1123,1139]
      callee: MemberExpression[1123,1131]
        object: Identifier[1123,1126] name="log"
        property: Identifier[1127,1131] name="push"
      arguments: CallExpression[1132,1138]
        callee: Identifier[1132,1135] name="run"
        arguments: Literal[1136,1137] value=0 raw="0"
  body[4]: ExpressionStatement[1141,1168]
    expression: CallExpression[1141,1167]
      callee: MemberExpression[1141,1152]
        object: Identifier[1141,1148] name="console"
        property: Identifier[1149,1152] name="log"
      arguments: CallExpression[1153,1166]
        callee: MemberExpression[1153,1161]
          object: Identifier[1153,1156] name="log"
          property: Identifier[1157,1161] name="join"
        arguments: Literal[1162,1165] value="," raw="\",\""
```

## prints {"mode":"beautify"}: code

```
var log = [];
function use(value) {
  log.push(value);
  return value;
}
function run(param) {
  function viaVar() {
    return "var";
  }
  var unusedVar = viaVar;
  use(viaVar());
  var unusedSet;
  function viaAssignment() {
    return "set";
  }
  unusedSet = viaAssignment;
  use(viaAssignment());
  function viaReadName() {
    return "read";
  }
  var readName = viaReadName;
  if (param) readName = null;
  use(readName === viaReadName);
  function twice() {
    return "twice";
  }
  var first = twice;
  var second = twice;
  function toParam() {
    return "param";
  }
  param = toParam;
  use(toParam());
  function called() {
    return "called";
  }
  use(called());
  use(called());
  var early = late;
  use(typeof early);
  var late = function () {
    return "late";
  };
  use(late());
  return param === toParam;
}
log.push(run(0));
console.log(log.join(","));
```

## prints {"mode":"minify"}: code

```
var log=[];function use(value){log.push(value);return value}function run(param){function viaVar(){return"var"}var unusedVar=viaVar;use(viaVar());var unusedSet;function viaAssignment(){return"set"}unusedSet=viaAssignment;use(viaAssignment());function viaReadName(){return"read"}var readName=viaReadName;if(param)readName=null;use(readName===viaReadName);function twice(){return"twice"}var first=twice;var second=twice;function toParam(){return"param"}param=toParam;use(toParam());function called(){return"called"}use(called());use(called());var early=late;use(typeof early);var late=function(){return"late"};use(late());return param===toParam}log.push(run(0));console.log(log.join(","));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function use(value){return log.push(value),value}function run(param){use("var"),use("set");function viaReadName(){return"read"}var readName=viaReadName;if(param)readName=null;use(readName===viaReadName);function toParam(){return"param"}param=toParam,use("param"),use("called"),use("called"),use(typeof late);var late=function(){return"late"};return use(late()),param===toParam}log.push(run(0)),console.log(log.join(","));
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var log=[];function use(a){return log.push(a),a}function run(a){use("var"),use("set");function r(){return"read"}var n=r;if(a)n=null;use(n===r);function u(){return"param"}a=u,use("param"),use("called"),use("called"),use(typeof t);var t=function(){return"late"};return use(t()),a===u}log.push(run(0)),console.log(log.join(","));
```

## prints {"mode":"copy"}: code

```
var log = [];
function use(value) {
	log.push(value);
	return value;
}
function run(param) {
	// Read once more by a `var` nothing reads: moved to its call.
	function viaVar() {
		return "var";
	}
	var unusedVar = viaVar;
	use(viaVar());
	// Read once more by an assignment nothing reads: moved to its call.
	var unusedSet;
	function viaAssignment() {
		return "set";
	}
	unusedSet = viaAssignment;
	use(viaAssignment());
	// Set to a name that is read: stays.
	function viaReadName() {
		return "read";
	}
	var readName = viaReadName;
	if (param) readName = null;
	use(readName === viaReadName);
	// Set to two names nothing reads: stays.
	function twice() {
		return "twice";
	}
	var first = twice;
	var second = twice;
	// Set to a parameter: stays.
	function toParam() {
		return "param";
	}
	param = toParam;
	use(toParam());
	// Read twice as a call: stays.
	function called() {
		return "called";
	}
	use(called());
	use(called());
	// Read by a `var` before a `var` declares it: stays.
	var early = late;
	use(typeof early);
	var late = function () {
		return "late";
	};
	use(late());
	return param === toParam;
}
log.push(run(0));
console.log(log.join(","));

```
