## tokenizes: tokens

```
var[0,3] name[4,10] =[11,12] [[13,14] ][14,15] ;[15,16] var[17,20] name[21,25] =[26,27] {[28,29] name[31,38] ([38,39] )[39,40] {[41,42] name[45,51] .[51,52] name[52,56] ([56,57] string[57,74|58,73]="left conversion" )[74,75] ;[75,76] return[79,85] num[86,87] ;[87,88] }[90,91] }[92,93] ;[93,94] var[95,98] name[99,104] =[105,106] {[107,108] name[110,117] ([117,118] )[118,119] {[120,121] name[124,130] .[130,131] name[131,135] ([135,136] string[136,154|137,153]="right conversion" )[154,155] ;[155,156] return[159,165] num[166,167] ;[167,168] }[170,171] }[172,173] ;[173,174] function[175,183] name[184,190] ([190,191] )[191,192] {[193,194] var[196,199] name[200,205] =[206,207] name[208,212] ;[212,213] name[215,220] _=[221,223] name[224,229] ;[229,230] }[231,232] function[233,241] name[242,250] ([250,251] )[251,252] {[253,254] var[256,259] name[260,265] =[266,267] name[268,272] ;[272,273] return[275,281] ([282,283] name[283,288] _=[289,291] name[292,297] )[297,298] ;[298,299] }[300,301] name[302,308] ([308,309] )[309,310] ;[310,311] name[312,319] .[319,320] name[320,323] ([323,324] name[324,332] ([332,333] )[333,334] ,[334,335] name[336,342] .[342,343] name[343,347] ([347,348] string[348,351|349,350]="," )[351,352] )[352,353] ;[353,354] function[355,363] name[364,372] ([372,373] )[373,374] {[375,376] var[378,381] name[382,387] =[388,389] name[390,394] ;[394,395] name[397,402] _=[403,405] {[406,407] name[408,415] :[415,416] ([417,418] )[418,419] =>[420,422] ([423,424] name[424,431] .[431,432] name[432,435] ([435,436] name[436,441] ==/!=/===/!==[442,445] name[446,450] )[450,451] ,[451,452] num[453,454] )[454,455] }[456,457] ;[457,458] }[459,460] name[461,469] ([469,470] )[470,471] ;[471,472] function[473,481] name[482,491] ([491,492] )[492,493] {[494,495] var[497,500] name[501,506] =[507,508] num[509,510] ;[510,511] return[513,519] ([520,521] name[521,526] _=[527,529] name[530,534] ([534,535] string[535,546|536,545]="local + 1" )[546,547] )[547,548] ;[548,549] }[550,551] name[552,559] .[559,560] name[560,563] ([563,564] name[564,573] ([573,574] )[574,575] )[575,576] ;[576,577] function[578,586] name[587,595] ([595,596] )[596,597] {[598,599] var[601,604] name[605,610] =[611,612] name[613,617] ;[617,618] name[620,625] _=[626,628] name[629,634] ;[634,635] return[637,643] name[644,649] ;[649,650] }[651,652] name[653,660] .[660,661] name[661,664] ([664,665] name[665,673] ([673,674] )[674,675] )[675,676] ;[676,677] function[678,686] name[687,694] ([694,695] )[695,696] {[697,698] var[700,703] name[704,709] =[710,711] false[712,717] ;[717,718] name[720,725] _=[726,729] name[730,737] .[737,738] name[738,741] ([741,742] string[742,755|743,754]="unreachable" )[755,756] ;[756,757] }[758,759] name[760,767] ([767,768] )[768,769] ;[769,770] name[771,781] .[781,782] name[782,794] =[795,796] name[797,801] ;[801,802] name[803,813] .[813,814] name[814,827] =[828,829] name[830,835] ;[835,836] function[837,845] name[846,858] ([858,859] )[859,860] {[861,862] var[864,867] name[868,873] =[874,875] name[876,888] ;[888,889] name[891,896] _=[897,899] name[900,913] ;[913,914] }[915,916] function[917,925] name[926,940] ([940,941] )[941,942] {[943,944] var[946,949] name[950,955] =[956,957] name[958,970] ;[970,971] return[973,979] ([980,981] name[981,986] _=[987,989] name[990,1003] )[1003,1004] ;[1004,1005] }[1006,1007] name[1008,1020] ([1020,1021] )[1021,1022] ;[1022,1023] name[1024,1031] .[1031,1032] name[1032,1035] ([1035,1036] name[1036,1050] ([1050,1051] )[1051,1052] ,[1052,1053] name[1054,1060] .[1060,1061] name[1061,1065] ([1065,1066] string[1066,1069|1067,1068]="," )[1069,1070] )[1070,1071] ;[1071,1072] end=1073
```

## parses: tree

```
Program[0,1073] sourceType="module"
  body[0]: VariableDeclaration[0,16] kind="var"
    declarations: VariableDeclarator[4,15]
      id: Identifier[4,10] name="events"
      init: ArrayExpression[13,15]
  body[1]: VariableDeclaration[17,94] kind="var"
    declarations: VariableDeclarator[21,93]
      id: Identifier[21,25] name="left"
      init: ObjectExpression[28,93]
        properties: Property[31,91] method kind="init"
          key: Identifier[31,38] name="valueOf"
          value: FunctionExpression[38,91]
            body: BlockStatement[41,91]
              body[0]: ExpressionStatement[45,76]
                expression: CallExpression[45,75]
                  callee: MemberExpression[45,56]
                    object: Identifier[45,51] name="events"
                    property: Identifier[52,56] name="push"
                  arguments: Literal[57,74] value="left conversion" raw="\"left conversion\""
              body[1]: ReturnStatement[79,88]
                argument: Literal[86,87] value=3 raw="3"
  body[2]: VariableDeclaration[95,174] kind="var"
    declarations: VariableDeclarator[99,173]
      id: Identifier[99,104] name="right"
      init: ObjectExpression[107,173]
        properties: Property[110,171] method kind="init"
          key: Identifier[110,117] name="valueOf"
          value: FunctionExpression[117,171]
            body: BlockStatement[120,171]
              body[0]: ExpressionStatement[124,156]
                expression: CallExpression[124,155]
                  callee: MemberExpression[124,135]
                    object: Identifier[124,130] name="events"
                    property: Identifier[131,135] name="push"
                  arguments: Literal[136,154] value="right conversion" raw="\"right conversion\""
              body[1]: ReturnStatement[159,168]
                argument: Literal[166,167] value=4 raw="4"
  body[3]: FunctionDeclaration[175,232]
    id: Identifier[184,190] name="unread"
    body: BlockStatement[193,232]
      body[0]: VariableDeclaration[196,213] kind="var"
        declarations: VariableDeclarator[200,212]
          id: Identifier[200,205] name="local"
          init: Identifier[208,212] name="left"
      body[1]: ExpressionStatement[215,230]
        expression: AssignmentExpression[215,229] operator="+="
          left: Identifier[215,220] name="local"
          right: Identifier[224,229] name="right"
  body[4]: FunctionDeclaration[233,301]
    id: Identifier[242,250] name="returned"
    body: BlockStatement[253,301]
      body[0]: VariableDeclaration[256,273] kind="var"
        declarations: VariableDeclarator[260,272]
          id: Identifier[260,265] name="local"
          init: Identifier[268,272] name="left"
      body[1]: ReturnStatement[275,299]
        argument: AssignmentExpression[283,297] operator="*="
          left: Identifier[283,288] name="local"
          right: Identifier[292,297] name="right"
  body[5]: ExpressionStatement[302,311]
    expression: CallExpression[302,310]
      callee: Identifier[302,308] name="unread"
  body[6]: ExpressionStatement[312,354]
    expression: CallExpression[312,353]
      callee: MemberExpression[312,323]
        object: Identifier[312,319] name="console"
        property: Identifier[320,323] name="log"
      arguments[0]: CallExpression[324,334]
        callee: Identifier[324,332] name="returned"
      arguments[1]: CallExpression[336,352]
        callee: MemberExpression[336,347]
          object: Identifier[336,342] name="events"
          property: Identifier[343,347] name="join"
        arguments: Literal[348,351] value="," raw="\",\""
  body[7]: FunctionDeclaration[355,460]
    id: Identifier[364,372] name="captured"
    body: BlockStatement[375,460]
      body[0]: VariableDeclaration[378,395] kind="var"
        declarations: VariableDeclarator[382,394]
          id: Identifier[382,387] name="local"
          init: Identifier[390,394] name="left"
      body[1]: ExpressionStatement[397,458]
        expression: AssignmentExpression[397,457] operator="+="
          left: Identifier[397,402] name="local"
          right: ObjectExpression[406,457]
            properties: Property[408,455] kind="init"
              key: Identifier[408,415] name="valueOf"
              value: ArrowFunctionExpression[417,455] expression
                body: SequenceExpression[424,454]
                  expressions[0]: CallExpression[424,451]
                    callee: MemberExpression[424,435]
                      object: Identifier[424,431] name="console"
                      property: Identifier[432,435] name="log"
                    arguments: BinaryExpression[436,450] operator="==="
                      left: Identifier[436,441] name="local"
                      right: Identifier[446,450] name="left"
                  expressions[1]: Literal[453,454] value=1 raw="1"
  body[8]: ExpressionStatement[461,472]
    expression: CallExpression[461,471]
      callee: Identifier[461,469] name="captured"
  body[9]: FunctionDeclaration[473,551]
    id: Identifier[482,491] name="evaluated"
    body: BlockStatement[494,551]
      body[0]: VariableDeclaration[497,511] kind="var"
        declarations: VariableDeclarator[501,510]
          id: Identifier[501,506] name="local"
          init: Literal[509,510] value=1 raw="1"
      body[1]: ReturnStatement[513,549]
        argument: AssignmentExpression[521,547] operator="*="
          left: Identifier[521,526] name="local"
          right: CallExpression[530,547]
            callee: Identifier[530,534] name="eval"
            arguments: Literal[535,546] value="local + 1" raw="\"local + 1\""
  body[10]: ExpressionStatement[552,577]
    expression: CallExpression[552,576]
      callee: MemberExpression[552,563]
        object: Identifier[552,559] name="console"
        property: Identifier[560,563] name="log"
      arguments: CallExpression[564,575]
        callee: Identifier[564,573] name="evaluated"
  body[11]: FunctionDeclaration[578,652]
    id: Identifier[587,595] name="retained"
    body: BlockStatement[598,652]
      body[0]: VariableDeclaration[601,618] kind="var"
        declarations: VariableDeclarator[605,617]
          id: Identifier[605,610] name="local"
          init: Identifier[613,617] name="left"
      body[1]: ExpressionStatement[620,635]
        expression: AssignmentExpression[620,634] operator="+="
          left: Identifier[620,625] name="local"
          right: Identifier[629,634] name="right"
      body[2]: ReturnStatement[637,650]
        argument: Identifier[644,649] name="local"
  body[12]: ExpressionStatement[653,677]
    expression: CallExpression[653,676]
      callee: MemberExpression[653,664]
        object: Identifier[653,660] name="console"
        property: Identifier[661,664] name="log"
      arguments: CallExpression[665,675]
        callee: Identifier[665,673] name="retained"
  body[13]: FunctionDeclaration[678,759]
    id: Identifier[687,694] name="logical"
    body: BlockStatement[697,759]
      body[0]: VariableDeclaration[700,718] kind="var"
        declarations: VariableDeclarator[704,717]
          id: Identifier[704,709] name="local"
          init: Literal[712,717] value=false raw="false"
      body[1]: ExpressionStatement[720,757]
        expression: AssignmentExpression[720,756] operator="&&="
          left: Identifier[720,725] name="local"
          right: CallExpression[730,756]
            callee: MemberExpression[730,741]
              object: Identifier[730,737] name="console"
              property: Identifier[738,741] name="log"
            arguments: Literal[742,755] value="unreachable" raw="\"unreachable\""
  body[14]: ExpressionStatement[760,770]
    expression: CallExpression[760,769]
      callee: Identifier[760,767] name="logical"
  body[15]: ExpressionStatement[771,802]
    expression: AssignmentExpression[771,801] operator="="
      left: MemberExpression[771,794]
        object: Identifier[771,781] name="globalThis"
        property: Identifier[782,794] name="snapshotLeft"
      right: Identifier[797,801] name="left"
  body[16]: ExpressionStatement[803,836]
    expression: AssignmentExpression[803,835] operator="="
      left: MemberExpression[803,827]
        object: Identifier[803,813] name="globalThis"
        property: Identifier[814,827] name="snapshotRight"
      right: Identifier[830,835] name="right"
  body[17]: FunctionDeclaration[837,916]
    id: Identifier[846,858] name="globalUnread"
    body: BlockStatement[861,916]
      body[0]: VariableDeclaration[864,889] kind="var"
        declarations: VariableDeclarator[868,888]
          id: Identifier[868,873] name="local"
          init: Identifier[876,888] name="snapshotLeft"
      body[1]: ExpressionStatement[891,914]
        expression: AssignmentExpression[891,913] operator="+="
          left: Identifier[891,896] name="local"
          right: Identifier[900,913] name="snapshotRight"
  body[18]: FunctionDeclaration[917,1007]
    id: Identifier[926,940] name="globalReturned"
    body: BlockStatement[943,1007]
      body[0]: VariableDeclaration[946,971] kind="var"
        declarations: VariableDeclarator[950,970]
          id: Identifier[950,955] name="local"
          init: Identifier[958,970] name="snapshotLeft"
      body[1]: ReturnStatement[973,1005]
        argument: AssignmentExpression[981,1003] operator="*="
          left: Identifier[981,986] name="local"
          right: Identifier[990,1003] name="snapshotRight"
  body[19]: ExpressionStatement[1008,1023]
    expression: CallExpression[1008,1022]
      callee: Identifier[1008,1020] name="globalUnread"
  body[20]: ExpressionStatement[1024,1072]
    expression: CallExpression[1024,1071]
      callee: MemberExpression[1024,1035]
        object: Identifier[1024,1031] name="console"
        property: Identifier[1032,1035] name="log"
      arguments[0]: CallExpression[1036,1052]
        callee: Identifier[1036,1050] name="globalReturned"
      arguments[1]: CallExpression[1054,1070]
        callee: MemberExpression[1054,1065]
          object: Identifier[1054,1060] name="events"
          property: Identifier[1061,1065] name="join"
        arguments: Literal[1066,1069] value="," raw="\",\""
```

## prints {"mode":"beautify"}: code

```
var events = [];
var left = {
  valueOf() {
    events.push("left conversion");
    return 3;
  },
};
var right = {
  valueOf() {
    events.push("right conversion");
    return 4;
  },
};
function unread() {
  var local = left;
  local += right;
}
function returned() {
  var local = left;
  return local *= right;
}
unread();
console.log(returned(), events.join(","));
function captured() {
  var local = left;
  local += { valueOf: () => (console.log(local === left), 1) };
}
captured();
function evaluated() {
  var local = 1;
  return local *= eval("local + 1");
}
console.log(evaluated());
function retained() {
  var local = left;
  local += right;
  return local;
}
console.log(retained());
function logical() {
  var local = false;
  local &&= console.log("unreachable");
}
logical();
globalThis.snapshotLeft = left;
globalThis.snapshotRight = right;
function globalUnread() {
  var local = snapshotLeft;
  local += snapshotRight;
}
function globalReturned() {
  var local = snapshotLeft;
  return local *= snapshotRight;
}
globalUnread();
console.log(globalReturned(), events.join(","));
```

## prints {"mode":"minify"}: code

```
var events=[];var left={valueOf(){events.push("left conversion");return 3}};var right={valueOf(){events.push("right conversion");return 4}};function unread(){var local=left;local+=right}function returned(){var local=left;return local*=right}unread();console.log(returned(),events.join(","));function captured(){var local=left;local+={valueOf:()=>(console.log(local===left),1)}}captured();function evaluated(){var local=1;return local*=eval("local + 1")}console.log(evaluated());function retained(){var local=left;local+=right;return local}console.log(retained());function logical(){var local=false;local&&=console.log("unreachable")}logical();globalThis.snapshotLeft=left;globalThis.snapshotRight=right;function globalUnread(){var local=snapshotLeft;local+=snapshotRight}function globalReturned(){var local=snapshotLeft;return local*=snapshotRight}globalUnread();console.log(globalReturned(),events.join(","));
```

## prints {"mode":"minify","compress":{"defaults":false,"side_effects":true,"unused":true},"mangle":false}: code

```
var events=[],left={valueOf:()=>(events.push("left conversion"),3)},right={valueOf:()=>(events.push("right conversion"),4)};function unread(){var local=left;local+=right}function returned(){var local=left;return local*right}unread();console.log(returned(),events.join(","));function captured(){var local=left;local+={valueOf:()=>(console.log(local===left),1)}}captured();function evaluated(){var local=1;return local*=eval("local + 1")}console.log(evaluated());function retained(){var local=left;return local+right}console.log(retained());function logical(){var local=!1;local&&=console.log("unreachable")}logical();globalThis.snapshotLeft=left;globalThis.snapshotRight=right;function globalUnread(){snapshotLeft+snapshotRight}function globalReturned(){return snapshotLeft*snapshotRight}globalUnread();console.log(globalReturned(),events.join(","));
```

## prints {"mode":"minify","compress":{"defaults":false,"side_effects":true,"unused":false},"mangle":false}: code

```
var events=[],left={valueOf:()=>(events.push("left conversion"),3)},right={valueOf:()=>(events.push("right conversion"),4)};function unread(){var local=left;local+=right}function returned(){var local=left;return local*=right}unread();console.log(returned(),events.join(","));function captured(){var local=left;local+={valueOf:()=>(console.log(local===left),1)}}captured();function evaluated(){var local=1;return local*=eval("local + 1")}console.log(evaluated());function retained(){var local=left;return local+=right}console.log(retained());function logical(){var local=!1;local&&=console.log("unreachable")}logical();globalThis.snapshotLeft=left;globalThis.snapshotRight=right;function globalUnread(){var local=snapshotLeft;local+=snapshotRight}function globalReturned(){var local=snapshotLeft;return local*=snapshotRight}globalUnread();console.log(globalReturned(),events.join(","));
```

## prints {"mode":"copy"}: code

```
var events = [];
var left = {
	valueOf() {
		events.push("left conversion");
		return 3;
	}
};
var right = {
	valueOf() {
		events.push("right conversion");
		return 4;
	}
};
function unread() {
	var local = left;
	local += right;
}
function returned() {
	var local = left;
	return (local *= right);
}
unread();
console.log(returned(), events.join(","));
function captured() {
	var local = left;
	local += { valueOf: () => (console.log(local === left), 1) };
}
captured();
function evaluated() {
	var local = 1;
	return (local *= eval("local + 1"));
}
console.log(evaluated());
function retained() {
	var local = left;
	local += right;
	return local;
}
console.log(retained());
function logical() {
	var local = false;
	local &&= console.log("unreachable");
}
logical();
globalThis.snapshotLeft = left;
globalThis.snapshotRight = right;
function globalUnread() {
	var local = snapshotLeft;
	local += snapshotRight;
}
function globalReturned() {
	var local = snapshotLeft;
	return (local *= snapshotRight);
}
globalUnread();
console.log(globalReturned(), events.join(","));

```
