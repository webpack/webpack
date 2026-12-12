## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,29] ([29,30] name[30,34] )[34,35] {[36,37] var[39,42] name[43,48] ,[48,49] name[50,51] ,[51,52] name[53,54] ;[54,55] name[57,62] =[63,64] name[65,69] .[69,70] name[70,76] ?[77,78] name[79,83] :[84,85] [[86,87] num[87,88] ][88,89] ;[89,90] for[92,95] ([96,97] name[97,98] =[99,100] num[101,102] ,[102,103] name[104,105] =[106,107] name[108,113] .[113,114] name[114,120] ;[120,121] name[122,123] </>/<=/>=[124,125] name[126,127] ;[127,128] name[129,130] ++/--[130,132] )[132,133] name[134,137] .[137,138] name[138,142] ([142,143] name[143,148] [[148,149] name[149,150] ][150,151] )[151,152] ;[152,153] return[155,161] name[162,163] +/-[164,165] name[166,167] ;[167,168] }[169,170] function[171,179] name[180,187] ([187,188] )[188,189] {[190,191] var[193,196] name[197,198] ;[198,199] for[201,204] ([205,206] name[206,207] =[208,209] num[210,211] ,[211,212] num[213,214] ;[214,215] name[216,217] </>/<=/>=[218,219] num[220,221] ;[221,222] name[223,224] ++/--[224,226] )[226,227] name[228,231] .[231,232] name[232,236] ([236,237] name[237,238] )[238,239] ;[239,240] return[242,248] name[249,250] ;[250,251] }[252,253] function[254,262] name[263,272] ([272,273] )[273,274] {[275,276] var[278,281] name[282,283] ,[283,284] name[285,286] ;[286,287] for[289,292] ([293,294] name[294,295] =[296,297] num[298,299] ,[299,300] name[301,302] =[303,304] name[305,306] ;[306,307] name[308,309] </>/<=/>=[310,311] num[312,313] ;[313,314] name[315,316] ++/--[316,318] )[318,319] name[320,323] .[323,324] name[324,328] ([328,329] name[329,330] ,[330,331] name[332,333] )[333,334] ;[334,335] return[337,343] name[344,345] ;[345,346] }[347,348] function[349,357] name[358,364] ([364,365] )[365,366] {[367,368] var[370,373] name[374,375] ,[375,376] name[379,380] =[381,382] num[383,384] ;[384,385] for[387,390] ([391,392] name[392,393] =[394,395] name[396,397] ,[397,398] name[399,400] =[401,402] num[403,404] ;[404,405] name[406,407] </>/<=/>=[408,409] num[410,411] ;[411,412] name[413,414] ++/--[414,416] )[416,417] name[418,421] .[421,422] name[422,426] ([426,427] name[427,428] ,[428,429] name[430,431] )[431,432] ;[432,433] return[435,441] name[442,443] +/-[444,445] name[446,447] ;[447,448] }[449,450] function[451,459] name[460,466] ([466,467] )[467,468] {[469,470] var[472,475] name[476,477] ;[477,478] for[480,483] ([484,485] name[485,486] =[487,488] num[489,490] ,[490,491] name[492,495] .[495,496] name[496,500] ([500,501] string[501,508|502,507]="start" )[508,509] ;[509,510] name[511,512] </>/<=/>=[513,514] num[515,516] ;[516,517] name[518,519] ++/--[519,521] )[521,522] name[523,526] .[526,527] name[527,531] ([531,532] name[532,533] )[533,534] ;[534,535] return[537,543] name[544,545] ;[545,546] }[547,548] function[549,557] name[558,562] ([562,563] name[563,567] )[567,568] {[569,570] if[572,574] ([575,576] name[576,580] )[580,581] var[582,585] name[586,592] =[593,594] num[595,596] ;[596,597] return[599,605] name[606,612] ;[612,613] }[614,615] name[616,623] .[623,624] name[624,627] ([627,628] name[628,632] ([632,633] num[633,634] )[634,635] ,[635,636] name[637,641] ([641,642] num[642,643] )[643,644] )[644,645] ;[645,646] name[647,654] .[654,655] name[655,658] ([658,659] name[659,665] ([665,666] [[666,667] num[667,668] ,[668,669] num[670,671] ][671,672] )[672,673] ,[673,674] name[675,682] ([682,683] )[683,684] ,[684,685] name[686,695] ([695,696] )[696,697] ,[697,698] name[699,705] ([705,706] )[706,707] ,[707,708] name[709,715] ([715,716] )[716,717] ,[717,718] name[719,722] .[722,723] name[723,727] ([727,728] )[728,729] )[729,730] ;[730,731] end=732
```

## parses: tree

```
Program[0,732] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,170]
    id: Identifier[23,29] name="joined"
    params: Identifier[30,34] name="list"
    body: BlockStatement[36,170]
      body[0]: VariableDeclaration[39,55] kind="var"
        declarations[0]: VariableDeclarator[43,48]
          id: Identifier[43,48] name="names"
        declarations[1]: VariableDeclarator[50,51]
          id: Identifier[50,51] name="i"
        declarations[2]: VariableDeclarator[53,54]
          id: Identifier[53,54] name="l"
      body[1]: ExpressionStatement[57,90]
        expression: AssignmentExpression[57,89] operator="="
          left: Identifier[57,62] name="names"
          right: ConditionalExpression[65,89]
            test: MemberExpression[65,76]
              object: Identifier[65,69] name="list"
              property: Identifier[70,76] name="length"
            consequent: Identifier[79,83] name="list"
            alternate: ArrayExpression[86,89]
              elements: Literal[87,88] value=0 raw="0"
      body[2]: ForStatement[92,153]
        init: SequenceExpression[97,120]
          expressions[0]: AssignmentExpression[97,102] operator="="
            left: Identifier[97,98] name="i"
            right: Literal[101,102] value=0 raw="0"
          expressions[1]: AssignmentExpression[104,120] operator="="
            left: Identifier[104,105] name="l"
            right: MemberExpression[108,120]
              object: Identifier[108,113] name="names"
              property: Identifier[114,120] name="length"
        test: BinaryExpression[122,127] operator="<"
          left: Identifier[122,123] name="i"
          right: Identifier[126,127] name="l"
        update: UpdateExpression[129,132] operator="++"
          argument: Identifier[129,130] name="i"
        body: ExpressionStatement[134,153]
          expression: CallExpression[134,152]
            callee: MemberExpression[134,142]
              object: Identifier[134,137] name="log"
              property: Identifier[138,142] name="push"
            arguments: MemberExpression[143,151] computed
              object: Identifier[143,148] name="names"
              property: Identifier[149,150] name="i"
      body[3]: ReturnStatement[155,168]
        argument: BinaryExpression[162,167] operator="+"
          left: Identifier[162,163] name="i"
          right: Identifier[166,167] name="l"
  body[2]: FunctionDeclaration[171,253]
    id: Identifier[180,187] name="literal"
    body: BlockStatement[190,253]
      body[0]: VariableDeclaration[193,199] kind="var"
        declarations: VariableDeclarator[197,198]
          id: Identifier[197,198] name="i"
      body[1]: ForStatement[201,240]
        init: SequenceExpression[206,214]
          expressions[0]: AssignmentExpression[206,211] operator="="
            left: Identifier[206,207] name="i"
            right: Literal[210,211] value=0 raw="0"
          expressions[1]: Literal[213,214] value=0 raw="0"
        test: BinaryExpression[216,221] operator="<"
          left: Identifier[216,217] name="i"
          right: Literal[220,221] value=2 raw="2"
        update: UpdateExpression[223,226] operator="++"
          argument: Identifier[223,224] name="i"
        body: ExpressionStatement[228,240]
          expression: CallExpression[228,239]
            callee: MemberExpression[228,236]
              object: Identifier[228,231] name="log"
              property: Identifier[232,236] name="push"
            arguments: Identifier[237,238] name="i"
      body[2]: ReturnStatement[242,251]
        argument: Identifier[249,250] name="i"
  body[3]: FunctionDeclaration[254,348]
    id: Identifier[263,272] name="reordered"
    body: BlockStatement[275,348]
      body[0]: VariableDeclaration[278,287] kind="var"
        declarations[0]: VariableDeclarator[282,283]
          id: Identifier[282,283] name="a"
        declarations[1]: VariableDeclarator[285,286]
          id: Identifier[285,286] name="b"
      body[1]: ForStatement[289,335]
        init: SequenceExpression[294,306]
          expressions[0]: AssignmentExpression[294,299] operator="="
            left: Identifier[294,295] name="b"
            right: Literal[298,299] value=1 raw="1"
          expressions[1]: AssignmentExpression[301,306] operator="="
            left: Identifier[301,302] name="a"
            right: Identifier[305,306] name="b"
        test: BinaryExpression[308,313] operator="<"
          left: Identifier[308,309] name="a"
          right: Literal[312,313] value=3 raw="3"
        update: UpdateExpression[315,318] operator="++"
          argument: Identifier[315,316] name="a"
        body: ExpressionStatement[320,335]
          expression: CallExpression[320,334]
            callee: MemberExpression[320,328]
              object: Identifier[320,323] name="log"
              property: Identifier[324,328] name="push"
            arguments[0]: Identifier[329,330] name="a"
            arguments[1]: Identifier[332,333] name="b"
      body[2]: ReturnStatement[337,346]
        argument: Identifier[344,345] name="a"
  body[4]: FunctionDeclaration[349,450]
    id: Identifier[358,364] name="preset"
    body: BlockStatement[367,450]
      body[0]: VariableDeclaration[370,385] kind="var"
        declarations[0]: VariableDeclarator[374,375]
          id: Identifier[374,375] name="a"
        declarations[1]: VariableDeclarator[379,384]
          id: Identifier[379,380] name="b"
          init: Literal[383,384] value=2 raw="2"
      body[1]: ForStatement[387,433]
        init: SequenceExpression[392,404]
          expressions[0]: AssignmentExpression[392,397] operator="="
            left: Identifier[392,393] name="a"
            right: Identifier[396,397] name="b"
          expressions[1]: AssignmentExpression[399,404] operator="="
            left: Identifier[399,400] name="b"
            right: Literal[403,404] value=5 raw="5"
        test: BinaryExpression[406,411] operator="<"
          left: Identifier[406,407] name="a"
          right: Literal[410,411] value=3 raw="3"
        update: UpdateExpression[413,416] operator="++"
          argument: Identifier[413,414] name="a"
        body: ExpressionStatement[418,433]
          expression: CallExpression[418,432]
            callee: MemberExpression[418,426]
              object: Identifier[418,421] name="log"
              property: Identifier[422,426] name="push"
            arguments[0]: Identifier[427,428] name="a"
            arguments[1]: Identifier[430,431] name="b"
      body[2]: ReturnStatement[435,448]
        argument: BinaryExpression[442,447] operator="+"
          left: Identifier[442,443] name="a"
          right: Identifier[446,447] name="b"
  body[5]: FunctionDeclaration[451,548]
    id: Identifier[460,466] name="called"
    body: BlockStatement[469,548]
      body[0]: VariableDeclaration[472,478] kind="var"
        declarations: VariableDeclarator[476,477]
          id: Identifier[476,477] name="a"
      body[1]: ForStatement[480,535]
        init: SequenceExpression[485,509]
          expressions[0]: AssignmentExpression[485,490] operator="="
            left: Identifier[485,486] name="a"
            right: Literal[489,490] value=1 raw="1"
          expressions[1]: CallExpression[492,509]
            callee: MemberExpression[492,500]
              object: Identifier[492,495] name="log"
              property: Identifier[496,500] name="push"
            arguments: Literal[501,508] value="start" raw="\"start\""
        test: BinaryExpression[511,516] operator="<"
          left: Identifier[511,512] name="a"
          right: Literal[515,516] value=2 raw="2"
        update: UpdateExpression[518,521] operator="++"
          argument: Identifier[518,519] name="a"
        body: ExpressionStatement[523,535]
          expression: CallExpression[523,534]
            callee: MemberExpression[523,531]
              object: Identifier[523,526] name="log"
              property: Identifier[527,531] name="push"
            arguments: Identifier[532,533] name="a"
      body[2]: ReturnStatement[537,546]
        argument: Identifier[544,545] name="a"
  body[6]: FunctionDeclaration[549,615]
    id: Identifier[558,562] name="kept"
    params: Identifier[563,567] name="flag"
    body: BlockStatement[569,615]
      body[0]: IfStatement[572,597]
        test: Identifier[576,580] name="flag"
        consequent: VariableDeclaration[582,597] kind="var"
          declarations: VariableDeclarator[586,596]
            id: Identifier[586,592] name="result"
            init: Literal[595,596] value=1 raw="1"
      body[1]: ReturnStatement[599,613]
        argument: Identifier[606,612] name="result"
  body[7]: ExpressionStatement[616,646]
    expression: CallExpression[616,645]
      callee: MemberExpression[616,627]
        object: Identifier[616,623] name="console"
        property: Identifier[624,627] name="log"
      arguments[0]: CallExpression[628,635]
        callee: Identifier[628,632] name="kept"
        arguments: Literal[633,634] value=1 raw="1"
      arguments[1]: CallExpression[637,644]
        callee: Identifier[637,641] name="kept"
        arguments: Literal[642,643] value=0 raw="0"
  body[8]: ExpressionStatement[647,731]
    expression: CallExpression[647,730]
      callee: MemberExpression[647,658]
        object: Identifier[647,654] name="console"
        property: Identifier[655,658] name="log"
      arguments[0]: CallExpression[659,673]
        callee: Identifier[659,665] name="joined"
        arguments: ArrayExpression[666,672]
          elements[0]: Literal[667,668] value=3 raw="3"
          elements[1]: Literal[670,671] value=4 raw="4"
      arguments[1]: CallExpression[675,684]
        callee: Identifier[675,682] name="literal"
      arguments[2]: CallExpression[686,697]
        callee: Identifier[686,695] name="reordered"
      arguments[3]: CallExpression[699,707]
        callee: Identifier[699,705] name="preset"
      arguments[4]: CallExpression[709,717]
        callee: Identifier[709,715] name="called"
      arguments[5]: CallExpression[719,729]
        callee: MemberExpression[719,727]
          object: Identifier[719,722] name="log"
          property: Identifier[723,727] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function joined(list) {
  var names, i, l;
  names = list.length ? list : [0];
  for (i = 0, l = names.length; i < l; i++) log.push(names[i]);
  return i + l;
}
function literal() {
  var i;
  for (i = 0, 0; i < 2; i++) log.push(i);
  return i;
}
function reordered() {
  var a, b;
  for (b = 1, a = b; a < 3; a++) log.push(a, b);
  return a;
}
function preset() {
  var a, b = 2;
  for (a = b, b = 5; a < 3; a++) log.push(a, b);
  return a + b;
}
function called() {
  var a;
  for (a = 1, log.push("start"); a < 2; a++) log.push(a);
  return a;
}
function kept(flag) {
  if (flag) var result = 1;
  return result;
}
console.log(kept(1), kept(0));
console.log(
  joined([3, 4]),
  literal(),
  reordered(),
  preset(),
  called(),
  log.join()
);
```

## prints {"mode":"minify"}: code

```
var log=[];function joined(list){var names,i,l;names=list.length?list:[0];for(i=0,l=names.length;i<l;i++)log.push(names[i]);return i+l}function literal(){var i;for(i=0,0;i<2;i++)log.push(i);return i}function reordered(){var a,b;for(b=1,a=b;a<3;a++)log.push(a,b);return a}function preset(){var a,b=2;for(a=b,b=5;a<3;a++)log.push(a,b);return a+b}function called(){var a;for(a=1,log.push("start");a<2;a++)log.push(a);return a}function kept(flag){if(flag)var result=1;return result}console.log(kept(1),kept(0));console.log(joined([3,4]),literal(),reordered(),preset(),called(),log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function joined(list){var names=list.length?list:[0],i,l;for(i=0,l=names.length;i<l;i++)log.push(names[i]);return i+l}function literal(){for(var i=0;i<2;i++)log.push(i);return i}function reordered(){var a,b;for(b=1,a=b;a<3;a++)log.push(a,b);return a}function preset(){var a,b=2;for(a=b,b=5;a<3;a++)log.push(a,b);return a+b}function called(){var a;for(a=1,log.push("start");a<2;a++)log.push(a);return a}function kept(flag){if(flag)var result=1;return result}console.log(kept(1),kept(0)),console.log(joined([3,4]),literal(),reordered(),preset(),called(),log.join());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var log=[];function joined(list){var names=list.length?list:[0],i,l;for(i=0,l=names.length;i<l;i++)log.push(names[i]);return i+l}function literal(){for(var i=0;i<2;i++)log.push(i);return i}function reordered(){var a,b;for(b=1,a=b;a<3;a++)log.push(a,b);return a}function preset(){var a,b=2;for(a=b,b=5;a<3;a++)log.push(a,b);return a+b}function called(){var a;for(a=1,log.push(`start`);a<2;a++)log.push(a);return a}function kept(flag){if(flag)var result=1;return result}console.log(kept(1),kept(0)),console.log(joined([3,4]),literal(),reordered(),preset(),called(),log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function joined(list) {
	var names, i, l;
	names = list.length ? list : [0];
	for (i = 0, l = names.length; i < l; i++) log.push(names[i]);
	return i + l;
}
function literal() {
	var i;
	for (i = 0, 0; i < 2; i++) log.push(i);
	return i;
}
function reordered() {
	var a, b;
	for (b = 1, a = b; a < 3; a++) log.push(a, b);
	return a;
}
function preset() {
	var a,
		b = 2;
	for (a = b, b = 5; a < 3; a++) log.push(a, b);
	return a + b;
}
function called() {
	var a;
	for (a = 1, log.push("start"); a < 2; a++) log.push(a);
	return a;
}
function kept(flag) {
	if (flag) var result = 1;
	return result;
}
console.log(kept(1), kept(0));
console.log(joined([3, 4]), literal(), reordered(), preset(), called(), log.join());

```
