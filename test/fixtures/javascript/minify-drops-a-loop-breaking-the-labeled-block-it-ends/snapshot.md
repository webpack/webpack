## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] )[15,16] {[17,18] name[20,25] :[25,26] {[27,28] for[31,34] ([35,36] ;[36,37] ;[37,38] )[38,39] break[40,45] name[46,51] ;[51,52] }[54,55] name[57,64] .[64,65] name[65,68] ([68,69] string[69,76|70,75]="ended" )[76,77] ;[77,78] }[79,80] function[81,89] name[90,94] ([94,95] )[95,96] {[97,98] name[100,105] :[105,106] {[107,108] for[111,114] ([115,116] ;[116,117] ;[117,118] )[118,119] break[120,125] name[126,131] ;[131,132] name[135,142] .[142,143] name[143,146] ([146,147] string[147,156|148,155]="skipped" )[156,157] ;[157,158] }[160,161] name[163,170] .[170,171] name[171,174] ([174,175] string[175,181|176,180]="kept" )[181,182] ;[182,183] }[184,185] function[186,194] name[195,201] ([201,202] )[202,203] {[204,205] name[207,212] :[212,213] {[214,215] name[218,225] .[225,226] name[226,229] ([229,230] string[230,237|231,236]="first" )[237,238] ;[238,239] for[242,245] ([246,247] ;[247,248] ;[248,249] )[249,250] break[251,256] name[257,262] ;[262,263] }[265,266] }[267,268] function[269,277] name[278,286] ([286,287] )[287,288] {[289,290] name[292,297] :[297,298] {[299,300] for[303,306] ([307,308] var[308,311] name[312,313] =[314,315] name[316,323] .[323,324] name[324,327] ([327,328] string[328,338|329,337]="declared" )[338,339] ;[339,340] ;[341,342] )[343,344] break[345,350] name[351,356] ;[356,357] }[359,360] return[362,368] [[369,370] name[370,371] ,[371,372] name[373,374] ][374,375] ;[375,376] }[377,378] name[379,384] ([384,385] )[385,386] ;[386,387] name[388,392] ([392,393] )[393,394] ;[394,395] name[396,402] ([402,403] )[403,404] ;[404,405] name[406,414] ([414,415] )[415,416] ;[416,417] end=418
```

## parses: tree

```
Program[0,418] sourceType="module"
  body[0]: FunctionDeclaration[0,80]
    id: Identifier[9,14] name="ended"
    body: BlockStatement[17,80]
      body[0]: LabeledStatement[20,55]
        label: Identifier[20,25] name="block"
        body: BlockStatement[27,55]
          body: ForStatement[31,52]
            body: BreakStatement[40,52]
              label: Identifier[46,51] name="block"
      body[1]: ExpressionStatement[57,78]
        expression: CallExpression[57,77]
          callee: MemberExpression[57,68]
            object: Identifier[57,64] name="console"
            property: Identifier[65,68] name="log"
          arguments: Literal[69,76] value="ended" raw="\"ended\""
  body[1]: FunctionDeclaration[81,185]
    id: Identifier[90,94] name="kept"
    body: BlockStatement[97,185]
      body[0]: LabeledStatement[100,161]
        label: Identifier[100,105] name="block"
        body: BlockStatement[107,161]
          body[0]: ForStatement[111,132]
            body: BreakStatement[120,132]
              label: Identifier[126,131] name="block"
          body[1]: ExpressionStatement[135,158]
            expression: CallExpression[135,157]
              callee: MemberExpression[135,146]
                object: Identifier[135,142] name="console"
                property: Identifier[143,146] name="log"
              arguments: Literal[147,156] value="skipped" raw="\"skipped\""
      body[1]: ExpressionStatement[163,183]
        expression: CallExpression[163,182]
          callee: MemberExpression[163,174]
            object: Identifier[163,170] name="console"
            property: Identifier[171,174] name="log"
          arguments: Literal[175,181] value="kept" raw="\"kept\""
  body[2]: FunctionDeclaration[186,268]
    id: Identifier[195,201] name="joined"
    body: BlockStatement[204,268]
      body: LabeledStatement[207,266]
        label: Identifier[207,212] name="block"
        body: BlockStatement[214,266]
          body[0]: ExpressionStatement[218,239]
            expression: CallExpression[218,238]
              callee: MemberExpression[218,229]
                object: Identifier[218,225] name="console"
                property: Identifier[226,229] name="log"
              arguments: Literal[230,237] value="first" raw="\"first\""
          body[1]: ForStatement[242,263]
            body: BreakStatement[251,263]
              label: Identifier[257,262] name="block"
  body[3]: FunctionDeclaration[269,378]
    id: Identifier[278,286] name="declared"
    body: BlockStatement[289,378]
      body[0]: LabeledStatement[292,360]
        label: Identifier[292,297] name="block"
        body: BlockStatement[299,360]
          body: ForStatement[303,357]
            init: VariableDeclaration[308,339] kind="var"
              declarations: VariableDeclarator[312,339]
                id: Identifier[312,313] name="i"
                init: CallExpression[316,339]
                  callee: MemberExpression[316,327]
                    object: Identifier[316,323] name="console"
                    property: Identifier[324,327] name="log"
                  arguments: Literal[328,338] value="declared" raw="\"declared\""
            body: BreakStatement[345,357]
              label: Identifier[351,356] name="block"
      body[1]: ReturnStatement[362,376]
        argument: ArrayExpression[369,375]
          elements[0]: Identifier[370,371] name="i"
          elements[1]: Identifier[373,374] name="i"
  body[4]: ExpressionStatement[379,387]
    expression: CallExpression[379,386]
      callee: Identifier[379,384] name="ended"
  body[5]: ExpressionStatement[388,395]
    expression: CallExpression[388,394]
      callee: Identifier[388,392] name="kept"
  body[6]: ExpressionStatement[396,405]
    expression: CallExpression[396,404]
      callee: Identifier[396,402] name="joined"
  body[7]: ExpressionStatement[406,417]
    expression: CallExpression[406,416]
      callee: Identifier[406,414] name="declared"
```

## prints {"mode":"beautify"}: code

```
function ended() {
  block: {
    for (;;) break block;
  }
  console.log("ended");
}
function kept() {
  block: {
    for (;;) break block;
    console.log("skipped");
  }
  console.log("kept");
}
function joined() {
  block: {
    console.log("first");
    for (;;) break block;
  }
}
function declared() {
  block: {
    for (var i = console.log("declared"); ;) break block;
  }
  return [i, i];
}
ended();
kept();
joined();
declared();
```

## prints {"mode":"minify"}: code

```
function ended(){block:{for(;;)break block}console.log("ended")}function kept(){block:{for(;;)break block;console.log("skipped")}console.log("kept")}function joined(){block:{console.log("first");for(;;)break block}}function declared(){block:{for(var i=console.log("declared");;)break block}return[i,i]}ended();kept();joined();declared();
```

## prints {"mode":"minify","mangle":false}: code

```
function ended(){console.log("ended")}function kept(){block:{for(;;)break block;console.log("skipped")}console.log("kept")}function joined(){console.log("first")}function declared(){var i=console.log("declared");return[i,i]}ended(),kept(),joined(),declared();
```

## prints {"mode":"copy"}: code

```
function ended() {
	block: {
		for (;;) break block;
	}
	console.log("ended");
}
function kept() {
	block: {
		for (;;) break block;
		console.log("skipped");
	}
	console.log("kept");
}
function joined() {
	block: {
		console.log("first");
		for (;;) break block;
	}
}
function declared() {
	block: {
		for (var i = console.log("declared"); ; ) break block;
	}
	return [i, i];
}
ended();
kept();
joined();
declared();

```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function ended(){console.log("ended")}function kept(){block:{for(;;)break block;console.log("skipped")}console.log("kept")}function joined(){console.log("first")}function declared(){var i=console.log("declared");return[i,i]}ended(),kept(),joined(),declared();
```
