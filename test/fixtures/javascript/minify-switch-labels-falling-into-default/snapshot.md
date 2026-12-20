## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,20] )[20,21] {[22,23] switch[25,31] ([32,33] name[33,37] )[37,38] {[39,40] case[43,47] string[48,56|49,55]="object" :[56,57] return[61,67] num[68,69] ;[69,70] case[73,77] string[78,86|79,85]="string" :[86,87] case[90,94] string[95,103|96,102]="number" :[103,104] case[107,111] num[112,113] :[113,114] return[118,124] num[125,126] ;[126,127] default[130,137] :[137,138] return[142,148] num[149,150] ;[150,151] }[153,154] }[155,156] function[157,165] name[166,174] ([174,175] name[175,179] )[179,180] {[181,182] switch[184,190] ([191,192] name[192,196] )[196,197] {[198,199] case[202,206] string[207,215|208,214]="object" :[215,216] return[220,226] true[227,231] ;[231,232] default[235,242] :[242,243] return[247,253] false[254,259] ;[259,260] }[262,263] }[264,265] function[266,274] name[275,281] ([281,282] name[282,286] )[286,287] {[288,289] switch[291,297] ([298,299] name[299,303] )[303,304] {[305,306] case[309,313] string[314,322|315,321]="object" :[322,323] name[327,334] .[334,335] name[335,338] ([338,339] string[339,347|340,346]="object" )[347,348] ;[348,349] break[353,358] ;[358,359] case[362,366] string[367,375|368,374]="string" :[375,376] case[379,383] string[384,392|385,391]="number" :[392,393] name[397,404] .[404,405] name[405,408] ([408,409] string[409,415|410,414]="leaf" )[415,416] ;[416,417] break[421,426] ;[426,427] default[430,437] :[437,438] name[442,449] .[449,450] name[450,453] ([453,454] string[454,460|455,459]="leaf" )[460,461] ;[461,462] }[464,465] }[466,467] function[468,476] name[477,487] ([487,488] name[488,492] )[492,493] {[494,495] switch[497,503] ([504,505] name[505,509] )[509,510] {[511,512] case[515,519] string[520,528|521,527]="string" :[528,529] return[533,539] num[540,541] ;[541,542] default[545,552] :[552,553] return[557,563] num[564,565] ;[565,566] case[569,573] string[574,583|575,582]="string2" :[583,584] return[588,594] num[595,596] ;[596,597] }[599,600] }[601,602] for[603,606] ([607,608] const[608,613] name[614,618] name[619,621] [[622,623] string[623,631|624,630]="object" ,[631,632] string[633,641|634,640]="string" ,[641,642] string[643,651|644,650]="number" ,[651,652] num[653,654] ,[654,655] string[656,665|657,664]="string2" ,[665,666] string[667,674|668,673]="other" ][674,675] )[675,676] {[677,678] name[680,687] .[687,688] name[688,691] ([691,692] name[692,698] ([698,699] name[699,703] )[703,704] ,[704,705] name[706,714] ([714,715] name[715,719] )[719,720] ,[720,721] name[722,732] ([732,733] name[733,737] )[737,738] )[738,739] ;[739,740] name[742,748] ([748,749] name[749,753] )[753,754] ;[754,755] }[756,757] end=758
```

## parses: tree

```
Program[0,758] sourceType="module"
  body[0]: FunctionDeclaration[0,156]
    id: Identifier[9,15] name="kindOf"
    params: Identifier[16,20] name="kind"
    body: BlockStatement[22,156]
      body: SwitchStatement[25,154]
        discriminant: Identifier[33,37] name="kind"
        cases[0]: SwitchCase[43,70]
          test: Literal[48,56] value="object" raw="\"object\""
          consequent: ReturnStatement[61,70]
            argument: Literal[68,69] value=1 raw="1"
        cases[1]: SwitchCase[73,87]
          test: Literal[78,86] value="string" raw="\"string\""
        cases[2]: SwitchCase[90,104]
          test: Literal[95,103] value="number" raw="\"number\""
        cases[3]: SwitchCase[107,127]
          test: Literal[112,113] value=3 raw="3"
          consequent: ReturnStatement[118,127]
            argument: Literal[125,126] value=0 raw="0"
        cases[4]: SwitchCase[130,151]
          consequent: ReturnStatement[142,151]
            argument: Literal[149,150] value=0 raw="0"
  body[1]: FunctionDeclaration[157,265]
    id: Identifier[166,174] name="isObject"
    params: Identifier[175,179] name="kind"
    body: BlockStatement[181,265]
      body: SwitchStatement[184,263]
        discriminant: Identifier[192,196] name="kind"
        cases[0]: SwitchCase[202,232]
          test: Literal[207,215] value="object" raw="\"object\""
          consequent: ReturnStatement[220,232]
            argument: Literal[227,231] value=true raw="true"
        cases[1]: SwitchCase[235,260]
          consequent: ReturnStatement[247,260]
            argument: Literal[254,259] value=false raw="false"
  body[2]: FunctionDeclaration[266,467]
    id: Identifier[275,281] name="leafOf"
    params: Identifier[282,286] name="kind"
    body: BlockStatement[288,467]
      body: SwitchStatement[291,465]
        discriminant: Identifier[299,303] name="kind"
        cases[0]: SwitchCase[309,359]
          test: Literal[314,322] value="object" raw="\"object\""
          consequent[0]: ExpressionStatement[327,349]
            expression: CallExpression[327,348]
              callee: MemberExpression[327,338]
                object: Identifier[327,334] name="console"
                property: Identifier[335,338] name="log"
              arguments: Literal[339,347] value="object" raw="\"object\""
          consequent[1]: BreakStatement[353,359]
        cases[1]: SwitchCase[362,376]
          test: Literal[367,375] value="string" raw="\"string\""
        cases[2]: SwitchCase[379,427]
          test: Literal[384,392] value="number" raw="\"number\""
          consequent[0]: ExpressionStatement[397,417]
            expression: CallExpression[397,416]
              callee: MemberExpression[397,408]
                object: Identifier[397,404] name="console"
                property: Identifier[405,408] name="log"
              arguments: Literal[409,415] value="leaf" raw="\"leaf\""
          consequent[1]: BreakStatement[421,427]
        cases[3]: SwitchCase[430,462]
          consequent: ExpressionStatement[442,462]
            expression: CallExpression[442,461]
              callee: MemberExpression[442,453]
                object: Identifier[442,449] name="console"
                property: Identifier[450,453] name="log"
              arguments: Literal[454,460] value="leaf" raw="\"leaf\""
  body[3]: FunctionDeclaration[468,602]
    id: Identifier[477,487] name="laterMatch"
    params: Identifier[488,492] name="kind"
    body: BlockStatement[494,602]
      body: SwitchStatement[497,600]
        discriminant: Identifier[505,509] name="kind"
        cases[0]: SwitchCase[515,542]
          test: Literal[520,528] value="string" raw="\"string\""
          consequent: ReturnStatement[533,542]
            argument: Literal[540,541] value=0 raw="0"
        cases[1]: SwitchCase[545,566]
          consequent: ReturnStatement[557,566]
            argument: Literal[564,565] value=0 raw="0"
        cases[2]: SwitchCase[569,597]
          test: Literal[574,583] value="string2" raw="\"string2\""
          consequent: ReturnStatement[588,597]
            argument: Literal[595,596] value=2 raw="2"
  body[4]: ForOfStatement[603,757]
    left: VariableDeclaration[608,618] kind="const"
      declarations: VariableDeclarator[614,618]
        id: Identifier[614,618] name="kind"
    right: ArrayExpression[622,675]
      elements[0]: Literal[623,631] value="object" raw="\"object\""
      elements[1]: Literal[633,641] value="string" raw="\"string\""
      elements[2]: Literal[643,651] value="number" raw="\"number\""
      elements[3]: Literal[653,654] value=3 raw="3"
      elements[4]: Literal[656,665] value="string2" raw="\"string2\""
      elements[5]: Literal[667,674] value="other" raw="\"other\""
    body: BlockStatement[677,757]
      body[0]: ExpressionStatement[680,740]
        expression: CallExpression[680,739]
          callee: MemberExpression[680,691]
            object: Identifier[680,687] name="console"
            property: Identifier[688,691] name="log"
          arguments[0]: CallExpression[692,704]
            callee: Identifier[692,698] name="kindOf"
            arguments: Identifier[699,703] name="kind"
          arguments[1]: CallExpression[706,720]
            callee: Identifier[706,714] name="isObject"
            arguments: Identifier[715,719] name="kind"
          arguments[2]: CallExpression[722,738]
            callee: Identifier[722,732] name="laterMatch"
            arguments: Identifier[733,737] name="kind"
      body[1]: ExpressionStatement[742,755]
        expression: CallExpression[742,754]
          callee: Identifier[742,748] name="leafOf"
          arguments: Identifier[749,753] name="kind"
```

## prints {"mode":"beautify"}: code

```
function kindOf(kind) {
  switch (kind) {
    case "object":
    return 1;
    case "string":
    case "number":
    case 3:
    return 0;
    default:
    return 0;
  }
}
function isObject(kind) {
  switch (kind) {
    case "object":
    return true;
    default:
    return false;
  }
}
function leafOf(kind) {
  switch (kind) {
    case "object":
    console.log("object");
    break;
    case "string":
    case "number":
    console.log("leaf");
    break;
    default:
    console.log("leaf");
  }
}
function laterMatch(kind) {
  switch (kind) {
    case "string":
    return 0;
    default:
    return 0;
    case "string2":
    return 2;
  }
}
for (const kind of ["object", "string", "number", 3, "string2", "other"]) {
  console.log(kindOf(kind), isObject(kind), laterMatch(kind));
  leafOf(kind);
}
```

## prints {"mode":"minify"}: code

```
function kindOf(kind){switch(kind){case"object":return 1;case"string":case"number":case 3:return 0;default:return 0}}function isObject(kind){switch(kind){case"object":return true;default:return false}}function leafOf(kind){switch(kind){case"object":console.log("object");break;case"string":case"number":console.log("leaf");break;default:console.log("leaf")}}function laterMatch(kind){switch(kind){case"string":return 0;default:return 0;case"string2":return 2}}for(const kind of["object","string","number",3,"string2","other"]){console.log(kindOf(kind),isObject(kind),laterMatch(kind));leafOf(kind)}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function kindOf(kind){return+("object"===kind)}function isObject(kind){return"object"===kind}function leafOf(kind){switch(kind){case"object":console.log("object");break;default:console.log("leaf")}}function laterMatch(kind){if(kind!=="string2")return 0;return 2}for(let kind of["object","string","number",3,"string2","other"])console.log(kindOf(kind),isObject(kind),laterMatch(kind)),leafOf(kind);
```

## prints {"mode":"copy"}: code

```
function kindOf(kind) {
	switch (kind) {
		case "object":
			return 1;
		case "string":
		case "number":
		case 3:
			return 0;
		default:
			return 0;
	}
}
function isObject(kind) {
	switch (kind) {
		case "object":
			return true;
		default:
			return false;
	}
}
function leafOf(kind) {
	switch (kind) {
		case "object":
			console.log("object");
			break;
		case "string":
		case "number":
			console.log("leaf");
			break;
		default:
			console.log("leaf");
	}
}
function laterMatch(kind) {
	switch (kind) {
		case "string":
			return 0;
		default:
			return 0;
		case "string2":
			return 2;
	}
}
for (const kind of ["object", "string", "number", 3, "string2", "other"]) {
	console.log(kindOf(kind), isObject(kind), laterMatch(kind));
	leafOf(kind);
}

```
