## tokenizes: tokens

```
for[0,3] ([4,5] var[5,8] name[9,17] =[18,19] num[20,21] ;[21,22] name[23,31] </>/<=/>=[32,33] num[34,35] ;[35,36] name[37,45] ++/--[45,47] )[47,48] {[49,50] try[52,55] {[56,57] switch[60,66] ([67,68] name[68,76] )[76,77] {[78,79] case[83,87] num[88,89] :[89,90] name[95,102] .[102,103] name[103,106] ([106,107] string[107,113|108,112]="zero" )[113,114] ;[114,115] name[120,123] name[124,130] =[131,132] name[133,137] .[137,138] name[138,141] ([141,142] name[142,150] ,[150,151] num[152,153] )[153,154] ;[154,155] default[159,166] :[166,167] name[172,179] .[179,180] name[180,183] ([183,184] string[184,194|185,193]="fallback" )[194,195] ;[195,196] break[201,206] ;[206,207] case[211,215] num[216,217] :[217,218] name[223,226] name[227,231] =[232,233] name[234,242] ;[242,243] name[248,255] .[255,256] name[256,259] ([259,260] string[260,265|261,264]="one" ,[265,266] name[267,271] )[271,272] ;[272,273] }[276,277] }[279,280] catch[281,286] ([287,288] name[288,293] )[293,294] {[295,296] name[299,306] .[306,307] name[307,310] ([310,311] name[311,316] .[316,317] name[317,321] )[321,322] ;[322,323] }[325,326] }[327,328] try[330,333] {[334,335] switch[337,343] ([344,345] num[345,346] )[346,347] {[348,349] case[352,356] num[357,358] :[358,359] name[363,370] .[370,371] name[371,374] ([374,375] string[375,383|376,382]="notice" )[383,384] ;[384,385] comment[389,431|391,429|389,391]/* name[435,438] name[439,451] =[452,453] name[454,458] .[458,459] name[459,462] ([462,463] name[463,471] ,[471,472] num[473,474] )[474,475] ;[475,476] default[479,486] :[486,487] name[491,498] .[498,499] name[499,502] ([502,503] string[503,517|504,516]="after notice" )[517,518] ;[518,519] }[521,522] }[523,524] catch[525,530] ([531,532] name[532,537] )[537,538] {[539,540] name[542,549] .[549,550] name[550,553] ([553,554] name[554,559] .[559,560] name[560,564] )[564,565] ;[565,566] }[567,568] end=569
```

## parses: tree

```
Program[0,569] sourceType="module"
  body[0]: ForStatement[0,328]
    init: VariableDeclaration[5,21] kind="var"
      declarations: VariableDeclarator[9,21]
        id: Identifier[9,17] name="selected"
        init: Literal[20,21] value=0 raw="0"
    test: BinaryExpression[23,35] operator="<"
      left: Identifier[23,31] name="selected"
      right: Literal[34,35] value=3 raw="3"
    update: UpdateExpression[37,47] operator="++"
      argument: Identifier[37,45] name="selected"
    body: BlockStatement[49,328]
      body: TryStatement[52,326]
        block: BlockStatement[56,280]
          body: SwitchStatement[60,277]
            discriminant: Identifier[68,76] name="selected"
            cases[0]: SwitchCase[83,155]
              test: Literal[88,89] value=0 raw="0"
              consequent[0]: ExpressionStatement[95,115]
                expression: CallExpression[95,114]
                  callee: MemberExpression[95,106]
                    object: Identifier[95,102] name="console"
                    property: Identifier[103,106] name="log"
                  arguments: Literal[107,113] value="zero" raw="\"zero\""
              consequent[1]: VariableDeclaration[120,155] kind="let"
                declarations: VariableDeclarator[124,154]
                  id: Identifier[124,130] name="unused"
                  init: CallExpression[133,154]
                    callee: MemberExpression[133,141]
                      object: Identifier[133,137] name="Math"
                      property: Identifier[138,141] name="max"
                    arguments[0]: Identifier[142,150] name="Infinity"
                    arguments[1]: Literal[152,153] value=0 raw="0"
            cases[1]: SwitchCase[159,207]
              consequent[0]: ExpressionStatement[172,196]
                expression: CallExpression[172,195]
                  callee: MemberExpression[172,183]
                    object: Identifier[172,179] name="console"
                    property: Identifier[180,183] name="log"
                  arguments: Literal[184,194] value="fallback" raw="\"fallback\""
              consequent[1]: BreakStatement[201,207]
            cases[2]: SwitchCase[211,273]
              test: Literal[216,217] value=1 raw="1"
              consequent[0]: VariableDeclaration[223,243] kind="let"
                declarations: VariableDeclarator[227,242]
                  id: Identifier[227,231] name="kept"
                  init: Identifier[234,242] name="selected"
              consequent[1]: ExpressionStatement[248,273]
                expression: CallExpression[248,272]
                  callee: MemberExpression[248,259]
                    object: Identifier[248,255] name="console"
                    property: Identifier[256,259] name="log"
                  arguments[0]: Literal[260,265] value="one" raw="\"one\""
                  arguments[1]: Identifier[267,271] name="kept"
        handler: CatchClause[281,326]
          param: Identifier[288,293] name="error"
          body: BlockStatement[295,326]
            body: ExpressionStatement[299,323]
              expression: CallExpression[299,322]
                callee: MemberExpression[299,310]
                  object: Identifier[299,306] name="console"
                  property: Identifier[307,310] name="log"
                arguments: MemberExpression[311,321]
                  object: Identifier[311,316] name="error"
                  property: Identifier[317,321] name="name"
  body[1]: TryStatement[330,568]
    block: BlockStatement[334,524]
      body: SwitchStatement[337,522]
        discriminant: Literal[345,346] value=0 raw="0"
        cases[0]: SwitchCase[352,476]
          test: Literal[357,358] value=0 raw="0"
          consequent[0]: ExpressionStatement[363,385]
            expression: CallExpression[363,384]
              callee: MemberExpression[363,374]
                object: Identifier[363,370] name="console"
                property: Identifier[371,374] name="log"
              arguments: Literal[375,383] value="notice" raw="\"notice\""
          consequent[1]: VariableDeclaration[435,476] kind="let"
            declarations: VariableDeclarator[439,475]
              id: Identifier[439,451] name="unusedNotice"
              init: CallExpression[454,475]
                callee: MemberExpression[454,462]
                  object: Identifier[454,458] name="Math"
                  property: Identifier[459,462] name="max"
                arguments[0]: Identifier[463,471] name="Infinity"
                arguments[1]: Literal[473,474] value=0 raw="0"
        cases[1]: SwitchCase[479,519]
          consequent: ExpressionStatement[491,519]
            expression: CallExpression[491,518]
              callee: MemberExpression[491,502]
                object: Identifier[491,498] name="console"
                property: Identifier[499,502] name="log"
              arguments: Literal[503,517] value="after notice" raw="\"after notice\""
    handler: CatchClause[525,568]
      param: Identifier[532,537] name="error"
      body: BlockStatement[539,568]
        body: ExpressionStatement[542,566]
          expression: CallExpression[542,565]
            callee: MemberExpression[542,553]
              object: Identifier[542,549] name="console"
              property: Identifier[550,553] name="log"
            arguments: MemberExpression[554,564]
              object: Identifier[554,559] name="error"
              property: Identifier[560,564] name="name"
```

## prints {"mode":"beautify"}: code

```
for (var selected = 0; selected < 3; selected++) {
  try {
    switch (selected) {
      case 0:
        console.log("zero");
        let unused = Math.max(Infinity, 0);
      default:
        console.log("fallback");
        break;
      case 1:
        let kept = selected;
        console.log("one", kept);
    }
  } catch (error) {
    console.log(error.name);
  }
}

try {
  switch (0) {
    case 0:
      console.log("notice");
      let unusedNotice = Math.max(Infinity, 0);
    default:
      console.log("after notice");
  }
} catch (error) {
  console.log(error.name);
}
```

## prints {"mode":"minify"}: code

```
for(var selected=0;selected<3;selected++){try{switch(selected){case 0:console.log("zero");let unused=Math.max(Infinity,0);default:console.log("fallback");break;case 1:let kept=selected;console.log("one",kept)}}catch(error){console.log(error.name)}}try{switch(0){case 0:console.log("notice");let unusedNotice=Math.max(Infinity,0);default:console.log("after notice")}}catch(error){console.log(error.name)}
```

## prints {"mode":"minify","compress":{"dead_code":false},"mangle":false,"format":{"comments":"all"}}: code

```
for(var selected=0;selected<3;selected++)try{switch(selected){case 0:console.log("zero");default:console.log("fallback");break;case 1:let kept=selected;console.log("one",kept)}}catch(error){console.log(error.name)}try{switch(0){case 0:console.log("notice");
/* @license retained declaration notice */
default:console.log("after notice")}}catch(error){console.log(error.name)}
```

## prints {"mode":"minify","compress":{"dead_code":false},"mangle":true,"toplevel":true}: code

```
for(var e=0;e<3;e++)try{switch(e){case 0:console.log("zero");default:console.log("fallback");break;case 1:let o=e;console.log("one",o)}}catch(e){console.log(e.name)}try{switch(0){case 0:console.log("notice");
/* @license retained declaration notice */
default:console.log("after notice")}}catch(e){console.log(e.name)}
```

## prints {"mode":"minify","compress":{"dead_code":false},"mangle":true,"format":{"semicolons":false}}: code

```
for(var selected=0;selected<3;selected++)try{switch(selected){case 0:console.log("zero")
default:console.log("fallback")
break
case 1:let e=selected
console.log("one",e)}}catch(e){console.log(e.name)}try{switch(0){case 0:console.log("notice")

;/* @license retained declaration notice */
default:console.log("after notice")}}catch(e){console.log(e.name)}
```

## prints {"mode":"copy"}: code

```
for (var selected = 0; selected < 3; selected++) {
	try {
		switch (selected) {
			case 0:
				console.log("zero");
				let unused = Math.max(Infinity, 0);
			default:
				console.log("fallback");
				break;
			case 1:
				let kept = selected;
				console.log("one", kept);
		}
	} catch (error) {
		console.log(error.name);
	}
}

try {
	switch (0) {
		case 0:
			console.log("notice");
			/* @license retained declaration notice */
			let unusedNotice = Math.max(Infinity, 0);
		default:
			console.log("after notice");
	}
} catch (error) {
	console.log(error.name);
}

```
