## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] name[13,16] )[16,17] {[18,19] switch[21,27] ([28,29] name[29,32] )[32,33] {[34,35] case[38,42] num[43,44] :[44,45] name[49,56] .[56,57] name[57,60] ([60,61] string[61,67|62,66]="same" ,[67,68] name[69,72] )[72,73] ;[73,74] break[78,83] ;[83,84] default[87,94] :[94,95] name[99,106] .[106,107] name[107,110] ([110,111] string[111,117|112,116]="same" ,[117,118] name[119,122] )[122,123] ;[123,124] break[128,133] ;[133,134] case[137,141] string[142,147|143,146]="qux" :[147,148] name[152,159] .[159,160] name[160,163] ([163,164] string[164,170|165,169]="same" ,[170,171] name[172,175] )[175,176] ;[176,177] break[181,186] ;[186,187] }[189,190] }[191,192] function[193,201] name[202,209] ([209,210] name[210,213] )[213,214] {[215,216] switch[218,224] ([225,226] name[226,229] )[229,230] {[231,232] case[235,239] num[240,241] :[241,242] name[246,253] .[253,254] name[254,257] ([257,258] string[258,263|259,262]="one" ,[263,264] name[265,268] )[268,269] ;[269,270] break[274,279] ;[279,280] default[283,290] :[290,291] name[295,302] .[302,303] name[303,306] ([306,307] string[307,314|308,313]="other" ,[314,315] name[316,319] )[319,320] ;[320,321] }[323,324] }[325,326] function[327,335] name[336,348] ([348,349] name[349,352] )[352,353] {[354,355] switch[357,363] ([364,365] name[365,368] )[368,369] {[370,371] case[374,378] num[379,380] :[380,381] name[385,392] .[392,393] name[393,396] ([396,397] string[397,403|398,402]="same" ,[403,404] name[405,408] )[408,409] ;[409,410] default[413,420] :[420,421] name[425,432] .[432,433] name[433,436] ([436,437] string[437,443|438,442]="same" ,[443,444] name[445,448] )[448,449] ;[449,450] }[452,453] }[454,455] name[456,459] ([459,460] num[460,461] )[461,462] ;[462,463] name[464,467] ([467,468] num[468,469] )[469,470] ;[470,471] name[472,475] ([475,476] string[476,481|477,480]="qux" )[481,482] ;[482,483] name[484,491] ([491,492] num[492,493] )[493,494] ;[494,495] name[496,503] ([503,504] num[504,505] )[505,506] ;[506,507] name[508,520] ([520,521] num[521,522] )[522,523] ;[523,524] name[525,537] ([537,538] num[538,539] )[539,540] ;[540,541] var[542,545] name[546,550] =[551,552] [[553,554] ][554,555] ;[555,556] function[557,565] name[566,569] ([569,570] name[570,577] )[577,578] {[579,580] name[582,586] .[586,587] name[587,591] ([591,592] name[592,599] )[599,600] ;[600,601] }[602,603] function[604,612] name[613,619] ([619,620] name[620,623] )[623,624] {[625,626] switch[628,634] ([635,636] name[636,639] )[639,640] {[641,642] case[645,649] num[650,651] :[651,652] name[656,659] `[659,660] template[660,661] `[661,662] ;[662,663] break[667,672] ;[672,673] default[676,683] :[683,684] name[688,691] `[691,692] template[692,693] `[693,694] ;[694,695] }[697,698] }[699,700] name[701,707] ([707,708] num[708,709] )[709,710] ;[710,711] name[712,718] ([718,719] num[719,720] )[720,721] ;[721,722] name[723,730] .[730,731] name[731,734] ([734,735] name[735,739] [[739,740] num[740,741] ][741,742] ==/!=/===/!==[743,746] name[747,751] [[751,752] num[752,753] ][753,754] )[754,755] ;[755,756] end=757
```

## parses: tree

```
Program[0,757] sourceType="module"
  body[0]: FunctionDeclaration[0,192]
    id: Identifier[9,12] name="run"
    params: Identifier[13,16] name="foo"
    body: BlockStatement[18,192]
      body: SwitchStatement[21,190]
        discriminant: Identifier[29,32] name="foo"
        cases[0]: SwitchCase[38,84]
          test: Literal[43,44] value=1 raw="1"
          consequent[0]: ExpressionStatement[49,74]
            expression: CallExpression[49,73]
              callee: MemberExpression[49,60]
                object: Identifier[49,56] name="console"
                property: Identifier[57,60] name="log"
              arguments[0]: Literal[61,67] value="same" raw="\"same\""
              arguments[1]: Identifier[69,72] name="foo"
          consequent[1]: BreakStatement[78,84]
        cases[1]: SwitchCase[87,134]
          consequent[0]: ExpressionStatement[99,124]
            expression: CallExpression[99,123]
              callee: MemberExpression[99,110]
                object: Identifier[99,106] name="console"
                property: Identifier[107,110] name="log"
              arguments[0]: Literal[111,117] value="same" raw="\"same\""
              arguments[1]: Identifier[119,122] name="foo"
          consequent[1]: BreakStatement[128,134]
        cases[2]: SwitchCase[137,187]
          test: Literal[142,147] value="qux" raw="\"qux\""
          consequent[0]: ExpressionStatement[152,177]
            expression: CallExpression[152,176]
              callee: MemberExpression[152,163]
                object: Identifier[152,159] name="console"
                property: Identifier[160,163] name="log"
              arguments[0]: Literal[164,170] value="same" raw="\"same\""
              arguments[1]: Identifier[172,175] name="foo"
          consequent[1]: BreakStatement[181,187]
  body[1]: FunctionDeclaration[193,326]
    id: Identifier[202,209] name="differs"
    params: Identifier[210,213] name="foo"
    body: BlockStatement[215,326]
      body: SwitchStatement[218,324]
        discriminant: Identifier[226,229] name="foo"
        cases[0]: SwitchCase[235,280]
          test: Literal[240,241] value=1 raw="1"
          consequent[0]: ExpressionStatement[246,270]
            expression: CallExpression[246,269]
              callee: MemberExpression[246,257]
                object: Identifier[246,253] name="console"
                property: Identifier[254,257] name="log"
              arguments[0]: Literal[258,263] value="one" raw="\"one\""
              arguments[1]: Identifier[265,268] name="foo"
          consequent[1]: BreakStatement[274,280]
        cases[1]: SwitchCase[283,321]
          consequent: ExpressionStatement[295,321]
            expression: CallExpression[295,320]
              callee: MemberExpression[295,306]
                object: Identifier[295,302] name="console"
                property: Identifier[303,306] name="log"
              arguments[0]: Literal[307,314] value="other" raw="\"other\""
              arguments[1]: Identifier[316,319] name="foo"
  body[2]: FunctionDeclaration[327,455]
    id: Identifier[336,348] name="fallsThrough"
    params: Identifier[349,352] name="foo"
    body: BlockStatement[354,455]
      body: SwitchStatement[357,453]
        discriminant: Identifier[365,368] name="foo"
        cases[0]: SwitchCase[374,410]
          test: Literal[379,380] value=1 raw="1"
          consequent: ExpressionStatement[385,410]
            expression: CallExpression[385,409]
              callee: MemberExpression[385,396]
                object: Identifier[385,392] name="console"
                property: Identifier[393,396] name="log"
              arguments[0]: Literal[397,403] value="same" raw="\"same\""
              arguments[1]: Identifier[405,408] name="foo"
        cases[1]: SwitchCase[413,450]
          consequent: ExpressionStatement[425,450]
            expression: CallExpression[425,449]
              callee: MemberExpression[425,436]
                object: Identifier[425,432] name="console"
                property: Identifier[433,436] name="log"
              arguments[0]: Literal[437,443] value="same" raw="\"same\""
              arguments[1]: Identifier[445,448] name="foo"
  body[3]: ExpressionStatement[456,463]
    expression: CallExpression[456,462]
      callee: Identifier[456,459] name="run"
      arguments: Literal[460,461] value=1 raw="1"
  body[4]: ExpressionStatement[464,471]
    expression: CallExpression[464,470]
      callee: Identifier[464,467] name="run"
      arguments: Literal[468,469] value=2 raw="2"
  body[5]: ExpressionStatement[472,483]
    expression: CallExpression[472,482]
      callee: Identifier[472,475] name="run"
      arguments: Literal[476,481] value="qux" raw="\"qux\""
  body[6]: ExpressionStatement[484,495]
    expression: CallExpression[484,494]
      callee: Identifier[484,491] name="differs"
      arguments: Literal[492,493] value=1 raw="1"
  body[7]: ExpressionStatement[496,507]
    expression: CallExpression[496,506]
      callee: Identifier[496,503] name="differs"
      arguments: Literal[504,505] value=2 raw="2"
  body[8]: ExpressionStatement[508,524]
    expression: CallExpression[508,523]
      callee: Identifier[508,520] name="fallsThrough"
      arguments: Literal[521,522] value=1 raw="1"
  body[9]: ExpressionStatement[525,541]
    expression: CallExpression[525,540]
      callee: Identifier[525,537] name="fallsThrough"
      arguments: Literal[538,539] value=2 raw="2"
  body[10]: VariableDeclaration[542,556] kind="var"
    declarations: VariableDeclarator[546,555]
      id: Identifier[546,550] name="seen"
      init: ArrayExpression[553,555]
  body[11]: FunctionDeclaration[557,603]
    id: Identifier[566,569] name="tag"
    params: Identifier[570,577] name="strings"
    body: BlockStatement[579,603]
      body: ExpressionStatement[582,601]
        expression: CallExpression[582,600]
          callee: MemberExpression[582,591]
            object: Identifier[582,586] name="seen"
            property: Identifier[587,591] name="push"
          arguments: Identifier[592,599] name="strings"
  body[12]: FunctionDeclaration[604,700]
    id: Identifier[613,619] name="tagged"
    params: Identifier[620,623] name="foo"
    body: BlockStatement[625,700]
      body: SwitchStatement[628,698]
        discriminant: Identifier[636,639] name="foo"
        cases[0]: SwitchCase[645,673]
          test: Literal[650,651] value=0 raw="0"
          consequent[0]: ExpressionStatement[656,663]
            expression: TaggedTemplateExpression[656,662]
              tag: Identifier[656,659] name="tag"
              quasi: TemplateLiteral[659,662]
                quasis: TemplateElement[660,661] value={"raw":"x","cooked":"x"} tail
          consequent[1]: BreakStatement[667,673]
        cases[1]: SwitchCase[676,695]
          consequent: ExpressionStatement[688,695]
            expression: TaggedTemplateExpression[688,694]
              tag: Identifier[688,691] name="tag"
              quasi: TemplateLiteral[691,694]
                quasis: TemplateElement[692,693] value={"raw":"x","cooked":"x"} tail
  body[13]: ExpressionStatement[701,711]
    expression: CallExpression[701,710]
      callee: Identifier[701,707] name="tagged"
      arguments: Literal[708,709] value=0 raw="0"
  body[14]: ExpressionStatement[712,722]
    expression: CallExpression[712,721]
      callee: Identifier[712,718] name="tagged"
      arguments: Literal[719,720] value=1 raw="1"
  body[15]: ExpressionStatement[723,756]
    expression: CallExpression[723,755]
      callee: MemberExpression[723,734]
        object: Identifier[723,730] name="console"
        property: Identifier[731,734] name="log"
      arguments: BinaryExpression[735,754] operator="==="
        left: MemberExpression[735,742] computed
          object: Identifier[735,739] name="seen"
          property: Literal[740,741] value=0 raw="0"
        right: MemberExpression[747,754] computed
          object: Identifier[747,751] name="seen"
          property: Literal[752,753] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function run(foo) {
  switch (foo) {
    case 1:
    console.log("same", foo);
    break;
    default:
    console.log("same", foo);
    break;
    case "qux":
    console.log("same", foo);
    break;
  }
}
function differs(foo) {
  switch (foo) {
    case 1:
    console.log("one", foo);
    break;
    default:
    console.log("other", foo);
  }
}
function fallsThrough(foo) {
  switch (foo) {
    case 1:
    console.log("same", foo);
    default:
    console.log("same", foo);
  }
}
run(1);
run(2);
run("qux");
differs(1);
differs(2);
fallsThrough(1);
fallsThrough(2);
var seen = [];
function tag(strings) {
  seen.push(strings);
}
function tagged(foo) {
  switch (foo) {
    case 0:
    tag`x`;
    break;
    default:
    tag`x`;
  }
}
tagged(0);
tagged(1);
console.log(seen[0] === seen[1]);
```

## prints {"mode":"minify"}: code

```
function run(foo){switch(foo){case 1:console.log("same",foo);break;default:console.log("same",foo);break;case"qux":console.log("same",foo);break}}function differs(foo){switch(foo){case 1:console.log("one",foo);break;default:console.log("other",foo)}}function fallsThrough(foo){switch(foo){case 1:console.log("same",foo);default:console.log("same",foo)}}run(1);run(2);run("qux");differs(1);differs(2);fallsThrough(1);fallsThrough(2);var seen=[];function tag(strings){seen.push(strings)}function tagged(foo){switch(foo){case 0:tag`x`;break;default:tag`x`}}tagged(0);tagged(1);console.log(seen[0]===seen[1]);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function run(foo){console.log("same",foo)}function differs(foo){foo===1?console.log("one",foo):console.log("other",foo)}function fallsThrough(foo){foo===1&&console.log("same",foo),console.log("same",foo)}run(1),run(2),run("qux"),differs(1),differs(2),fallsThrough(1),fallsThrough(2);var seen=[];function tag(strings){seen.push(strings)}function tagged(foo){if(foo===0)tag`x`;else tag`x`}tagged(0),tagged(1),console.log(seen[0]===seen[1]);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function run(foo){console.log("same",foo)}function differs(foo){foo===1?console.log("one",foo):console.log("other",foo)}function fallsThrough(foo){foo===1&&console.log("same",foo),console.log("same",foo)}run(1),run(2),run("qux"),differs(1),differs(2),fallsThrough(1),fallsThrough(2);var seen=[];function tag(strings){seen.push(strings)}function tagged(foo){if(foo===0)tag`x`;else tag`x`}tagged(0),tagged(1),console.log(seen[0]===seen[1]);
```

## prints {"mode":"copy"}: code

```
function run(foo) {
	switch (foo) {
		case 1:
			console.log("same", foo);
			break;
		default:
			console.log("same", foo);
			break;
		case "qux":
			console.log("same", foo);
			break;
	}
}
function differs(foo) {
	switch (foo) {
		case 1:
			console.log("one", foo);
			break;
		default:
			console.log("other", foo);
	}
}
function fallsThrough(foo) {
	switch (foo) {
		case 1:
			console.log("same", foo);
		default:
			console.log("same", foo);
	}
}
run(1);
run(2);
run("qux");
differs(1);
differs(2);
fallsThrough(1);
fallsThrough(2);
var seen = [];
function tag(strings) {
	seen.push(strings);
}
function tagged(foo) {
	switch (foo) {
		case 0:
			tag`x`;
			break;
		default:
			tag`x`;
	}
}
tagged(0);
tagged(1);
console.log(seen[0] === seen[1]);

```
