## tokenizes: tokens

```
function[0,8] name[9,16] ([16,17] )[17,18] {[19,20] var[22,25] name[26,27] ,[27,28] name[29,30] =[31,32] num[33,34] ;[34,35] for[37,40] ([41,42] name[42,43] =[44,45] name[46,47] ;[47,48] name[49,50] </>/<=/>=[51,52] num[53,54] ;[54,55] name[56,57] ++/--[57,59] )[59,60] name[61,68] .[68,69] name[69,72] ([72,73] name[73,74] )[74,75] ;[75,76] }[77,78] name[79,86] ([86,87] )[87,88] ;[88,89] var[90,93] name[94,101] =[102,103] num[104,105] ;[105,106] function[107,115] name[116,124] ([124,125] )[125,126] {[127,128] var[130,133] name[134,135] ,[135,136] name[137,138] =[139,140] num[141,142] ;[142,143] for[145,148] ([149,150] name[150,151] =[152,153] name[154,155] ,[155,156] name[157,164] =[165,166] num[167,168] ;[168,169] name[170,171] </>/<=/>=[172,173] num[174,175] ;[175,176] name[177,178] ++/--[178,180] )[180,181] name[182,189] .[189,190] name[190,193] ([193,194] name[194,195] ,[195,196] name[197,204] )[204,205] ;[205,206] }[207,208] name[209,217] ([217,218] )[218,219] ;[219,220] name[221,228] .[228,229] name[229,232] ([232,233] name[233,240] )[240,241] ;[241,242] function[243,251] name[252,260] ([260,261] )[261,262] {[263,264] var[266,269] name[270,271] ,[271,272] name[273,274] =[275,276] num[277,278] ,[278,279] name[280,285] =[286,287] num[288,289] ;[289,290] for[292,295] ([296,297] name[297,298] =[299,300] name[301,302] ;[302,303] name[304,305] </>/<=/>=[306,307] num[308,309] ;[309,310] name[311,312] ++/--[312,314] )[314,315] name[316,323] .[323,324] name[324,327] ([327,328] name[328,329] ,[329,330] name[331,336] ++/--[336,338] )[338,339] ;[339,340] }[341,342] name[343,351] ([351,352] )[352,353] ;[353,354] function[355,363] name[364,370] ([370,371] )[371,372] {[373,374] var[376,379] name[380,381] ;[381,382] try[384,387] {[388,389] throw[390,395] num[396,397] ;[397,398] }[399,400] catch[401,406] ([407,408] name[408,409] )[409,410] {[411,412] var[415,418] name[419,420] =[421,422] num[423,424] ;[424,425] for[428,431] ([432,433] name[433,434] =[435,436] name[437,438] ;[438,439] name[440,441] </>/<=/>=[442,443] num[444,445] ;[445,446] name[447,448] ++/--[448,450] )[450,451] name[452,459] .[459,460] name[460,463] ([463,464] name[464,465] )[465,466] ;[466,467] }[469,470] return[472,478] name[479,480] ;[480,481] }[482,483] name[484,491] .[491,492] name[492,495] ([495,496] name[496,502] ([502,503] )[503,504] )[504,505] ;[505,506] function[507,515] name[516,524] ([524,525] )[525,526] {[527,528] var[530,533] name[534,535] ;[535,536] {[538,539] name[542,545] name[546,547] ,[547,548] name[549,550] =[551,552] num[553,554] ;[554,555] for[558,561] ([562,563] name[563,564] =[565,566] name[567,568] ;[568,569] name[570,571] </>/<=/>=[572,573] num[574,575] ;[575,576] name[577,578] ++/--[578,580] )[580,581] name[582,589] .[589,590] name[590,593] ([593,594] name[594,595] )[595,596] ;[596,597] }[599,600] return[602,608] name[609,610] ;[610,611] }[612,613] name[614,621] .[621,622] name[622,625] ([625,626] name[626,634] ([634,635] )[635,636] )[636,637] ;[637,638] end=639
```

## parses: tree

```
Program[0,639] sourceType="module"
  body[0]: FunctionDeclaration[0,78]
    id: Identifier[9,16] name="wrapper"
    body: BlockStatement[19,78]
      body[0]: VariableDeclaration[22,35] kind="var"
        declarations[0]: VariableDeclarator[26,27]
          id: Identifier[26,27] name="i"
        declarations[1]: VariableDeclarator[29,34]
          id: Identifier[29,30] name="x"
          init: Literal[33,34] value=1 raw="1"
      body[1]: ForStatement[37,76]
        init: AssignmentExpression[42,47] operator="="
          left: Identifier[42,43] name="i"
          right: Identifier[46,47] name="x"
        test: BinaryExpression[49,54] operator="<"
          left: Identifier[49,50] name="i"
          right: Literal[53,54] value=3 raw="3"
        update: UpdateExpression[56,59] operator="++"
          argument: Identifier[56,57] name="i"
        body: ExpressionStatement[61,76]
          expression: CallExpression[61,75]
            callee: MemberExpression[61,72]
              object: Identifier[61,68] name="console"
              property: Identifier[69,72] name="log"
            arguments: Identifier[73,74] name="i"
  body[1]: ExpressionStatement[79,89]
    expression: CallExpression[79,88]
      callee: Identifier[79,86] name="wrapper"
  body[2]: VariableDeclaration[90,106] kind="var"
    declarations: VariableDeclarator[94,105]
      id: Identifier[94,101] name="outside"
      init: Literal[104,105] value=0 raw="0"
  body[3]: FunctionDeclaration[107,208]
    id: Identifier[116,124] name="sequence"
    body: BlockStatement[127,208]
      body[0]: VariableDeclaration[130,143] kind="var"
        declarations[0]: VariableDeclarator[134,135]
          id: Identifier[134,135] name="i"
        declarations[1]: VariableDeclarator[137,142]
          id: Identifier[137,138] name="x"
          init: Literal[141,142] value=1 raw="1"
      body[1]: ForStatement[145,206]
        init: SequenceExpression[150,168]
          expressions[0]: AssignmentExpression[150,155] operator="="
            left: Identifier[150,151] name="i"
            right: Identifier[154,155] name="x"
          expressions[1]: AssignmentExpression[157,168] operator="="
            left: Identifier[157,164] name="outside"
            right: Literal[167,168] value=2 raw="2"
        test: BinaryExpression[170,175] operator="<"
          left: Identifier[170,171] name="i"
          right: Literal[174,175] value=3 raw="3"
        update: UpdateExpression[177,180] operator="++"
          argument: Identifier[177,178] name="i"
        body: ExpressionStatement[182,206]
          expression: CallExpression[182,205]
            callee: MemberExpression[182,193]
              object: Identifier[182,189] name="console"
              property: Identifier[190,193] name="log"
            arguments[0]: Identifier[194,195] name="i"
            arguments[1]: Identifier[197,204] name="outside"
  body[4]: ExpressionStatement[209,220]
    expression: CallExpression[209,219]
      callee: Identifier[209,217] name="sequence"
  body[5]: ExpressionStatement[221,242]
    expression: CallExpression[221,241]
      callee: MemberExpression[221,232]
        object: Identifier[221,228] name="console"
        property: Identifier[229,232] name="log"
      arguments: Identifier[233,240] name="outside"
  body[6]: FunctionDeclaration[243,342]
    id: Identifier[252,260] name="retained"
    body: BlockStatement[263,342]
      body[0]: VariableDeclaration[266,290] kind="var"
        declarations[0]: VariableDeclarator[270,271]
          id: Identifier[270,271] name="i"
        declarations[1]: VariableDeclarator[273,278]
          id: Identifier[273,274] name="x"
          init: Literal[277,278] value=1 raw="1"
        declarations[2]: VariableDeclarator[280,289]
          id: Identifier[280,285] name="other"
          init: Literal[288,289] value=7 raw="7"
      body[1]: ForStatement[292,340]
        init: AssignmentExpression[297,302] operator="="
          left: Identifier[297,298] name="i"
          right: Identifier[301,302] name="x"
        test: BinaryExpression[304,309] operator="<"
          left: Identifier[304,305] name="i"
          right: Literal[308,309] value=3 raw="3"
        update: UpdateExpression[311,314] operator="++"
          argument: Identifier[311,312] name="i"
        body: ExpressionStatement[316,340]
          expression: CallExpression[316,339]
            callee: MemberExpression[316,327]
              object: Identifier[316,323] name="console"
              property: Identifier[324,327] name="log"
            arguments[0]: Identifier[328,329] name="i"
            arguments[1]: UpdateExpression[331,338] operator="++"
              argument: Identifier[331,336] name="other"
  body[7]: ExpressionStatement[343,354]
    expression: CallExpression[343,353]
      callee: Identifier[343,351] name="retained"
  body[8]: FunctionDeclaration[355,483]
    id: Identifier[364,370] name="caught"
    body: BlockStatement[373,483]
      body[0]: VariableDeclaration[376,382] kind="var"
        declarations: VariableDeclarator[380,381]
          id: Identifier[380,381] name="i"
      body[1]: TryStatement[384,470]
        block: BlockStatement[388,400]
          body: ThrowStatement[390,398]
            argument: Literal[396,397] value=9 raw="9"
        handler: CatchClause[401,470]
          param: Identifier[408,409] name="i"
          body: BlockStatement[411,470]
            body[0]: VariableDeclaration[415,425] kind="var"
              declarations: VariableDeclarator[419,424]
                id: Identifier[419,420] name="x"
                init: Literal[423,424] value=1 raw="1"
            body[1]: ForStatement[428,467]
              init: AssignmentExpression[433,438] operator="="
                left: Identifier[433,434] name="i"
                right: Identifier[437,438] name="x"
              test: BinaryExpression[440,445] operator="<"
                left: Identifier[440,441] name="i"
                right: Literal[444,445] value=3 raw="3"
              update: UpdateExpression[447,450] operator="++"
                argument: Identifier[447,448] name="i"
              body: ExpressionStatement[452,467]
                expression: CallExpression[452,466]
                  callee: MemberExpression[452,463]
                    object: Identifier[452,459] name="console"
                    property: Identifier[460,463] name="log"
                  arguments: Identifier[464,465] name="i"
      body[2]: ReturnStatement[472,481]
        argument: Identifier[479,480] name="i"
  body[9]: ExpressionStatement[484,506]
    expression: CallExpression[484,505]
      callee: MemberExpression[484,495]
        object: Identifier[484,491] name="console"
        property: Identifier[492,495] name="log"
      arguments: CallExpression[496,504]
        callee: Identifier[496,502] name="caught"
  body[10]: FunctionDeclaration[507,613]
    id: Identifier[516,524] name="shadowed"
    body: BlockStatement[527,613]
      body[0]: VariableDeclaration[530,536] kind="var"
        declarations: VariableDeclarator[534,535]
          id: Identifier[534,535] name="i"
      body[1]: BlockStatement[538,600]
        body[0]: VariableDeclaration[542,555] kind="let"
          declarations[0]: VariableDeclarator[546,547]
            id: Identifier[546,547] name="i"
          declarations[1]: VariableDeclarator[549,554]
            id: Identifier[549,550] name="x"
            init: Literal[553,554] value=1 raw="1"
        body[1]: ForStatement[558,597]
          init: AssignmentExpression[563,568] operator="="
            left: Identifier[563,564] name="i"
            right: Identifier[567,568] name="x"
          test: BinaryExpression[570,575] operator="<"
            left: Identifier[570,571] name="i"
            right: Literal[574,575] value=3 raw="3"
          update: UpdateExpression[577,580] operator="++"
            argument: Identifier[577,578] name="i"
          body: ExpressionStatement[582,597]
            expression: CallExpression[582,596]
              callee: MemberExpression[582,593]
                object: Identifier[582,589] name="console"
                property: Identifier[590,593] name="log"
              arguments: Identifier[594,595] name="i"
      body[2]: ReturnStatement[602,611]
        argument: Identifier[609,610] name="i"
  body[11]: ExpressionStatement[614,638]
    expression: CallExpression[614,637]
      callee: MemberExpression[614,625]
        object: Identifier[614,621] name="console"
        property: Identifier[622,625] name="log"
      arguments: CallExpression[626,636]
        callee: Identifier[626,634] name="shadowed"
```

## prints {"mode":"beautify"}: code

```
function wrapper() {
  var i, x = 1;
  for (i = x; i < 3; i++) console.log(i);
}
wrapper();
var outside = 0;
function sequence() {
  var i, x = 1;
  for (i = x, outside = 2; i < 3; i++) console.log(i, outside);
}
sequence();
console.log(outside);
function retained() {
  var i, x = 1, other = 7;
  for (i = x; i < 3; i++) console.log(i, other++);
}
retained();
function caught() {
  var i;
  try {
    throw 9;
  } catch (i) {
    var x = 1;
    for (i = x; i < 3; i++) console.log(i);
  }
  return i;
}
console.log(caught());
function shadowed() {
  var i;
  {
    let i, x = 1;
    for (i = x; i < 3; i++) console.log(i);
  }
  return i;
}
console.log(shadowed());
```

## prints {"mode":"minify"}: code

```
function wrapper(){var i,x=1;for(i=x;i<3;i++)console.log(i)}wrapper();var outside=0;function sequence(){var i,x=1;for(i=x,outside=2;i<3;i++)console.log(i,outside)}sequence();console.log(outside);function retained(){var i,x=1,other=7;for(i=x;i<3;i++)console.log(i,other++)}retained();function caught(){var i;try{throw 9}catch(i){var x=1;for(i=x;i<3;i++)console.log(i)}return i}console.log(caught());function shadowed(){var i;{let i,x=1;for(i=x;i<3;i++)console.log(i)}return i}console.log(shadowed());
```

## prints {"mode":"minify","compress":{"inline":false},"mangle":false}: code

```
function wrapper(){for(var i=1;i<3;i++)console.log(i)}wrapper();var outside=0;function sequence(){var i;for(i=1,outside=2;i<3;i++)console.log(i,outside)}sequence(),console.log(outside);function retained(){var i,other=7;for(i=1;i<3;i++)console.log(i,other++)}retained();function caught(){try{throw 9}catch(i){for(i=1;i<3;i++)console.log(i)}}console.log(caught());function shadowed(){{let i;for(i=1;i<3;i++)console.log(i)}}console.log(shadowed());
```

## prints {"mode":"minify","compress":{"inline":false},"mangle":true}: code

```
function wrapper(){for(var o=1;o<3;o++)console.log(o)}wrapper();var outside=0;function sequence(){var o;for(o=1,outside=2;o<3;o++)console.log(o,outside)}sequence(),console.log(outside);function retained(){var o,i=7;for(o=1;o<3;o++)console.log(o,i++)}retained();function caught(){try{throw 9}catch(o){for(o=1;o<3;o++)console.log(o)}}console.log(caught());function shadowed(){{let o;for(o=1;o<3;o++)console.log(o)}}console.log(shadowed());
```

## prints {"mode":"copy"}: code

```
function wrapper() {
	var i, x = 1;
	for (i = x; i < 3; i++) console.log(i);
}
wrapper();
var outside = 0;
function sequence() {
	var i, x = 1;
	for (i = x, outside = 2; i < 3; i++) console.log(i, outside);
}
sequence();
console.log(outside);
function retained() {
	var i, x = 1, other = 7;
	for (i = x; i < 3; i++) console.log(i, other++);
}
retained();
function caught() {
	var i;
	try { throw 9; } catch (i) {
		var x = 1;
		for (i = x; i < 3; i++) console.log(i);
	}
	return i;
}
console.log(caught());
function shadowed() {
	var i;
	{
		let i, x = 1;
		for (i = x; i < 3; i++) console.log(i);
	}
	return i;
}
console.log(shadowed());

```

## prints {"mode":"minify","compress":{"inline":false,"join_vars":false},"mangle":false}: code

```
function wrapper(){var i;for(i=1;i<3;i++)console.log(i)}wrapper();var outside=0;function sequence(){var i;for(i=1,outside=2;i<3;i++)console.log(i,outside)}sequence(),console.log(outside);function retained(){var i,other=7;for(i=1;i<3;i++)console.log(i,other++)}retained();function caught(){try{throw 9}catch(i){for(i=1;i<3;i++)console.log(i)}}console.log(caught());function shadowed(){{let i;for(i=1;i<3;i++)console.log(i)}}console.log(shadowed());
```
