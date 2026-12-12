## tokenizes: tokens

```
function[0,8] name[9,23] ([23,24] )[24,25] {[26,27] var[29,32] name[33,34] =[35,36] num[37,38] ;[38,39] while[41,46] ([47,48] num[48,49] )[49,50] var[51,54] name[55,56] ;[56,57] return[59,65] name[66,67] ;[67,68] }[69,70] function[71,79] name[80,89] ([89,90] name[90,91] )[91,92] {[93,94] while[96,101] ([102,103] false[103,108] )[108,109] {[110,111] var[114,117] name[118,119] =[120,121] num[122,123] ;[123,124] }[126,127] return[129,135] name[136,137] ;[137,138] }[139,140] function[141,149] name[150,163] ([163,164] )[164,165] {[166,167] name[169,170] =[171,172] num[173,174] ;[174,175] while[177,182] ([183,184] num[184,185] )[185,186] {[187,188] var[191,194] name[195,196] =[197,198] num[199,200] ;[200,201] }[203,204] return[206,212] name[213,214] ;[214,215] }[216,217] function[218,226] name[227,239] ([239,240] )[240,241] {[242,243] while[245,250] ([251,252] num[252,253] )[253,254] {[255,256] var[259,262] name[263,264] =[265,266] num[267,268] ;[268,269] }[271,272] name[274,275] ++/--[275,277] ;[277,278] return[280,286] name[287,288] ;[288,289] }[290,291] function[292,300] name[301,317] ([317,318] )[318,319] {[320,321] while[323,328] ([329,330] num[330,331] )[331,332] {[333,334] var[337,340] name[341,342] =[343,344] num[345,346] ;[346,347] }[349,350] function[352,360] name[361,364] ([364,365] )[365,366] {[367,368] name[371,372] =[373,374] num[375,376] ;[376,377] }[379,380] name[382,385] ([385,386] )[386,387] ;[387,388] return[390,396] name[397,398] ;[398,399] }[400,401] function[402,410] name[411,424] ([424,425] )[425,426] {[427,428] for[430,433] ([434,435] ;[435,436] num[437,438] ;[438,439] )[440,441] {[442,443] var[446,449] name[450,451] =[452,453] num[454,455] ;[455,456] }[458,459] var[461,464] name[465,466] =[467,468] num[469,470] ;[470,471] return[473,479] name[480,481] ;[481,482] }[483,484] function[485,493] name[494,508] ([508,509] )[509,510] {[511,512] var[514,517] name[518,522] =[523,524] num[525,526] ;[526,527] name[529,533] =[534,535] num[536,537] ;[537,538] name[540,541] =[542,543] num[544,545] ;[545,546] while[548,553] ([554,555] name[555,559] )[559,560] {[561,562] var[565,568] name[569,570] =[571,572] num[573,574] ;[574,575] }[577,578] return[580,586] name[587,588] ;[588,589] }[590,591] name[592,599] .[599,600] name[600,603] ([603,604] name[606,620] ([620,621] )[621,622] ,[622,623] name[625,634] ([634,635] num[635,636] )[636,637] ,[637,638] name[640,653] ([653,654] )[654,655] ,[655,656] name[658,670] ([670,671] )[671,672] ,[672,673] name[675,691] ([691,692] )[692,693] ,[693,694] name[696,709] ([709,710] )[710,711] ,[711,712] name[714,728] ([728,729] )[729,730] )[731,732] ;[732,733] end=734
```

## parses: tree

```
Program[0,734] sourceType="module"
  body[0]: FunctionDeclaration[0,70]
    id: Identifier[9,23] name="declaredBefore"
    body: BlockStatement[26,70]
      body[0]: VariableDeclaration[29,39] kind="var"
        declarations: VariableDeclarator[33,38]
          id: Identifier[33,34] name="q"
          init: Literal[37,38] value=7 raw="7"
      body[1]: WhileStatement[41,57]
        test: Literal[48,49] value=0 raw="0"
        body: VariableDeclaration[51,57] kind="var"
          declarations: VariableDeclarator[55,56]
            id: Identifier[55,56] name="q"
      body[2]: ReturnStatement[59,68]
        argument: Identifier[66,67] name="q"
  body[1]: FunctionDeclaration[71,140]
    id: Identifier[80,89] name="parameter"
    params: Identifier[90,91] name="q"
    body: BlockStatement[93,140]
      body[0]: WhileStatement[96,127]
        test: Literal[103,108] value=false raw="false"
        body: BlockStatement[110,127]
          body: VariableDeclaration[114,124] kind="var"
            declarations: VariableDeclarator[118,123]
              id: Identifier[118,119] name="q"
              init: Literal[122,123] value=1 raw="1"
      body[1]: ReturnStatement[129,138]
        argument: Identifier[136,137] name="q"
  body[2]: FunctionDeclaration[141,217]
    id: Identifier[150,163] name="writtenBefore"
    body: BlockStatement[166,217]
      body[0]: ExpressionStatement[169,175]
        expression: AssignmentExpression[169,174] operator="="
          left: Identifier[169,170] name="q"
          right: Literal[173,174] value=3 raw="3"
      body[1]: WhileStatement[177,204]
        test: Literal[184,185] value=0 raw="0"
        body: BlockStatement[187,204]
          body: VariableDeclaration[191,201] kind="var"
            declarations: VariableDeclarator[195,200]
              id: Identifier[195,196] name="q"
              init: Literal[199,200] value=1 raw="1"
      body[2]: ReturnStatement[206,215]
        argument: Identifier[213,214] name="q"
  body[3]: FunctionDeclaration[218,291]
    id: Identifier[227,239] name="updatedAfter"
    body: BlockStatement[242,291]
      body[0]: WhileStatement[245,272]
        test: Literal[252,253] value=0 raw="0"
        body: BlockStatement[255,272]
          body: VariableDeclaration[259,269] kind="var"
            declarations: VariableDeclarator[263,268]
              id: Identifier[263,264] name="q"
              init: Literal[267,268] value=1 raw="1"
      body[1]: ExpressionStatement[274,278]
        expression: UpdateExpression[274,277] operator="++"
          argument: Identifier[274,275] name="q"
      body[2]: ReturnStatement[280,289]
        argument: Identifier[287,288] name="q"
  body[4]: FunctionDeclaration[292,401]
    id: Identifier[301,317] name="writtenInClosure"
    body: BlockStatement[320,401]
      body[0]: WhileStatement[323,350]
        test: Literal[330,331] value=0 raw="0"
        body: BlockStatement[333,350]
          body: VariableDeclaration[337,347] kind="var"
            declarations: VariableDeclarator[341,346]
              id: Identifier[341,342] name="q"
              init: Literal[345,346] value=1 raw="1"
      body[1]: FunctionDeclaration[352,380]
        id: Identifier[361,364] name="set"
        body: BlockStatement[367,380]
          body: ExpressionStatement[371,377]
            expression: AssignmentExpression[371,376] operator="="
              left: Identifier[371,372] name="q"
              right: Literal[375,376] value=4 raw="4"
      body[2]: ExpressionStatement[382,388]
        expression: CallExpression[382,387]
          callee: Identifier[382,385] name="set"
      body[3]: ReturnStatement[390,399]
        argument: Identifier[397,398] name="q"
  body[5]: FunctionDeclaration[402,484]
    id: Identifier[411,424] name="declaredAfter"
    body: BlockStatement[427,484]
      body[0]: ForStatement[430,459]
        test: Literal[437,438] value=0 raw="0"
        body: BlockStatement[442,459]
          body: VariableDeclaration[446,456] kind="var"
            declarations: VariableDeclarator[450,455]
              id: Identifier[450,451] name="q"
              init: Literal[454,455] value=1 raw="1"
      body[1]: VariableDeclaration[461,471] kind="var"
        declarations: VariableDeclarator[465,470]
          id: Identifier[465,466] name="q"
          init: Literal[469,470] value=2 raw="2"
      body[2]: ReturnStatement[473,482]
        argument: Identifier[480,481] name="q"
  body[6]: FunctionDeclaration[485,591]
    id: Identifier[494,508] name="testKnownLater"
    body: BlockStatement[511,591]
      body[0]: VariableDeclaration[514,527] kind="var"
        declarations: VariableDeclarator[518,526]
          id: Identifier[518,522] name="test"
          init: Literal[525,526] value=1 raw="1"
      body[1]: ExpressionStatement[529,538]
        expression: AssignmentExpression[529,537] operator="="
          left: Identifier[529,533] name="test"
          right: Literal[536,537] value=0 raw="0"
      body[2]: ExpressionStatement[540,546]
        expression: AssignmentExpression[540,545] operator="="
          left: Identifier[540,541] name="q"
          right: Literal[544,545] value=3 raw="3"
      body[3]: WhileStatement[548,578]
        test: Identifier[555,559] name="test"
        body: BlockStatement[561,578]
          body: VariableDeclaration[565,575] kind="var"
            declarations: VariableDeclarator[569,574]
              id: Identifier[569,570] name="q"
              init: Literal[573,574] value=1 raw="1"
      body[4]: ReturnStatement[580,589]
        argument: Identifier[587,588] name="q"
  body[7]: ExpressionStatement[592,733]
    expression: CallExpression[592,732]
      callee: MemberExpression[592,603]
        object: Identifier[592,599] name="console"
        property: Identifier[600,603] name="log"
      arguments[0]: CallExpression[606,622]
        callee: Identifier[606,620] name="declaredBefore"
      arguments[1]: CallExpression[625,637]
        callee: Identifier[625,634] name="parameter"
        arguments: Literal[635,636] value=9 raw="9"
      arguments[2]: CallExpression[640,655]
        callee: Identifier[640,653] name="writtenBefore"
      arguments[3]: CallExpression[658,672]
        callee: Identifier[658,670] name="updatedAfter"
      arguments[4]: CallExpression[675,693]
        callee: Identifier[675,691] name="writtenInClosure"
      arguments[5]: CallExpression[696,711]
        callee: Identifier[696,709] name="declaredAfter"
      arguments[6]: CallExpression[714,730]
        callee: Identifier[714,728] name="testKnownLater"
```

## prints {"mode":"beautify"}: code

```
function declaredBefore() {
  var q = 7;
  while (0) var q;
  return q;
}
function parameter(q) {
  while (false) {
    var q = 1;
  }
  return q;
}
function writtenBefore() {
  q = 3;
  while (0) {
    var q = 1;
  }
  return q;
}
function updatedAfter() {
  while (0) {
    var q = 1;
  }
  q++;
  return q;
}
function writtenInClosure() {
  while (0) {
    var q = 1;
  }
  function set() {
    q = 4;
  }
  set();
  return q;
}
function declaredAfter() {
  for (;0;) {
    var q = 1;
  }
  var q = 2;
  return q;
}
function testKnownLater() {
  var test = 1;
  test = 0;
  q = 3;
  while (test) {
    var q = 1;
  }
  return q;
}
console.log(
  declaredBefore(),
  parameter(9),
  writtenBefore(),
  updatedAfter(),
  writtenInClosure(),
  declaredAfter(),
  testKnownLater()
);
```

## prints {"mode":"minify"}: code

```
function declaredBefore(){var q=7;while(0)var q;return q}function parameter(q){while(false){var q=1}return q}function writtenBefore(){q=3;while(0){var q=1}return q}function updatedAfter(){while(0){var q=1}q++;return q}function writtenInClosure(){while(0){var q=1}function set(){q=4}set();return q}function declaredAfter(){for(;0;){var q=1}var q=2;return q}function testKnownLater(){var test=1;test=0;q=3;while(test){var q=1}return q}console.log(declaredBefore(),parameter(9),writtenBefore(),updatedAfter(),writtenInClosure(),declaredAfter(),testKnownLater());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function declaredBefore(){var e=7,e;return e}function parameter(e){var e;return e}function writtenBefore(){e=3;var e;return e}function updatedAfter(){var e;return++e}function writtenInClosure(){var e;return e=4,e}function declaredAfter(){var e;return 2}function testKnownLater(){e=3;var e;return e}console.log(declaredBefore(),parameter(9),writtenBefore(),updatedAfter(),writtenInClosure(),declaredAfter(),testKnownLater());
```

## prints {"mode":"copy"}: code

```
function declaredBefore() {
	var q = 7;
	while (0) var q;
	return q;
}
function parameter(q) {
	while (false) {
		var q = 1;
	}
	return q;
}
function writtenBefore() {
	q = 3;
	while (0) {
		var q = 1;
	}
	return q;
}
function updatedAfter() {
	while (0) {
		var q = 1;
	}
	q++;
	return q;
}
function writtenInClosure() {
	while (0) {
		var q = 1;
	}
	function set() {
		q = 4;
	}
	set();
	return q;
}
function declaredAfter() {
	for (; 0; ) {
		var q = 1;
	}
	var q = 2;
	return q;
}
function testKnownLater() {
	var test = 1;
	test = 0;
	q = 3;
	while (test) {
		var q = 1;
	}
	return q;
}
console.log(
	declaredBefore(),
	parameter(9),
	writtenBefore(),
	updatedAfter(),
	writtenInClosure(),
	declaredAfter(),
	testKnownLater()
);

```
