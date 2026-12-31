## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,20] )[20,21] {[22,23] switch[25,31] ([32,33] name[33,37] )[37,38] {[39,40] case[43,47] string[48,56|49,55]="object" :[56,57] return[61,67] num[68,69] ;[69,70] case[73,77] string[78,86|79,85]="string" :[86,87] case[90,94] string[95,103|96,102]="number" :[103,104] case[107,111] num[112,113] :[113,114] return[118,124] num[125,126] ;[126,127] default[130,137] :[137,138] return[142,148] num[149,150] ;[150,151] }[153,154] }[155,156] function[157,165] name[166,174] ([174,175] name[175,179] )[179,180] {[181,182] switch[184,190] ([191,192] name[192,196] )[196,197] {[198,199] case[202,206] string[207,215|208,214]="object" :[215,216] return[220,226] num[227,228] ;[228,229] default[232,239] :[239,240] return[244,250] num[251,252] ;[252,253] case[256,260] string[261,267|262,266]="late" :[267,268] }[270,271] }[272,273] function[274,282] name[283,291] ([291,292] name[292,296] )[296,297] {[298,299] switch[301,307] ([308,309] name[309,313] )[313,314] {[315,316] case[319,323] string[324,332|325,331]="object" :[332,333] return[337,343] true[344,348] ;[348,349] default[352,359] :[359,360] return[364,370] false[371,376] ;[376,377] }[379,380] }[381,382] function[383,391] name[392,398] ([398,399] name[399,403] )[403,404] {[405,406] switch[408,414] ([415,416] name[416,420] )[420,421] {[422,423] case[426,430] string[431,439|432,438]="object" :[439,440] name[444,451] .[451,452] name[452,455] ([455,456] string[456,464|457,463]="object" )[464,465] ;[465,466] break[470,475] ;[475,476] case[479,483] string[484,492|485,491]="string" :[492,493] case[496,500] string[501,509|502,508]="number" :[509,510] name[514,521] .[521,522] name[522,525] ([525,526] string[526,532|527,531]="leaf" )[532,533] ;[533,534] break[538,543] ;[543,544] default[547,554] :[554,555] name[559,566] .[566,567] name[567,570] ([570,571] string[571,577|572,576]="leaf" )[577,578] ;[578,579] }[581,582] }[583,584] function[585,593] name[594,604] ([604,605] name[605,609] )[609,610] {[611,612] switch[614,620] ([621,622] name[622,626] )[626,627] {[628,629] case[632,636] string[637,645|638,644]="string" :[645,646] return[650,656] num[657,658] ;[658,659] default[662,669] :[669,670] return[674,680] num[681,682] ;[682,683] case[686,690] string[691,700|692,699]="string2" :[700,701] return[705,711] num[712,713] ;[713,714] }[716,717] }[718,719] for[720,723] ([724,725] const[725,730] name[731,735] name[736,738] [[739,740] string[740,748|741,747]="object" ,[748,749] string[750,758|751,757]="string" ,[758,759] string[760,768|761,767]="number" ,[768,769] num[770,771] ,[771,772] string[773,782|774,781]="string2" ,[782,783] string[784,791|785,790]="other" ][791,792] )[792,793] {[794,795] name[797,804] .[804,805] name[805,808] ([808,809] name[809,815] ([815,816] name[816,820] )[820,821] ,[821,822] name[823,831] ([831,832] name[832,836] )[836,837] ,[837,838] name[839,847] ([847,848] name[848,852] )[852,853] ,[853,854] name[855,865] ([865,866] name[866,870] )[870,871] )[871,872] ;[872,873] name[875,881] ([881,882] name[882,886] )[886,887] ;[887,888] }[889,890] end=891
```

## parses: tree

```
Program[0,891] sourceType="module"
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
  body[1]: FunctionDeclaration[157,273]
    id: Identifier[166,174] name="trailing"
    params: Identifier[175,179] name="kind"
    body: BlockStatement[181,273]
      body: SwitchStatement[184,271]
        discriminant: Identifier[192,196] name="kind"
        cases[0]: SwitchCase[202,229]
          test: Literal[207,215] value="object" raw="\"object\""
          consequent: ReturnStatement[220,229]
            argument: Literal[227,228] value=1 raw="1"
        cases[1]: SwitchCase[232,253]
          consequent: ReturnStatement[244,253]
            argument: Literal[251,252] value=0 raw="0"
        cases[2]: SwitchCase[256,268]
          test: Literal[261,267] value="late" raw="\"late\""
  body[2]: FunctionDeclaration[274,382]
    id: Identifier[283,291] name="isObject"
    params: Identifier[292,296] name="kind"
    body: BlockStatement[298,382]
      body: SwitchStatement[301,380]
        discriminant: Identifier[309,313] name="kind"
        cases[0]: SwitchCase[319,349]
          test: Literal[324,332] value="object" raw="\"object\""
          consequent: ReturnStatement[337,349]
            argument: Literal[344,348] value=true raw="true"
        cases[1]: SwitchCase[352,377]
          consequent: ReturnStatement[364,377]
            argument: Literal[371,376] value=false raw="false"
  body[3]: FunctionDeclaration[383,584]
    id: Identifier[392,398] name="leafOf"
    params: Identifier[399,403] name="kind"
    body: BlockStatement[405,584]
      body: SwitchStatement[408,582]
        discriminant: Identifier[416,420] name="kind"
        cases[0]: SwitchCase[426,476]
          test: Literal[431,439] value="object" raw="\"object\""
          consequent[0]: ExpressionStatement[444,466]
            expression: CallExpression[444,465]
              callee: MemberExpression[444,455]
                object: Identifier[444,451] name="console"
                property: Identifier[452,455] name="log"
              arguments: Literal[456,464] value="object" raw="\"object\""
          consequent[1]: BreakStatement[470,476]
        cases[1]: SwitchCase[479,493]
          test: Literal[484,492] value="string" raw="\"string\""
        cases[2]: SwitchCase[496,544]
          test: Literal[501,509] value="number" raw="\"number\""
          consequent[0]: ExpressionStatement[514,534]
            expression: CallExpression[514,533]
              callee: MemberExpression[514,525]
                object: Identifier[514,521] name="console"
                property: Identifier[522,525] name="log"
              arguments: Literal[526,532] value="leaf" raw="\"leaf\""
          consequent[1]: BreakStatement[538,544]
        cases[3]: SwitchCase[547,579]
          consequent: ExpressionStatement[559,579]
            expression: CallExpression[559,578]
              callee: MemberExpression[559,570]
                object: Identifier[559,566] name="console"
                property: Identifier[567,570] name="log"
              arguments: Literal[571,577] value="leaf" raw="\"leaf\""
  body[4]: FunctionDeclaration[585,719]
    id: Identifier[594,604] name="laterMatch"
    params: Identifier[605,609] name="kind"
    body: BlockStatement[611,719]
      body: SwitchStatement[614,717]
        discriminant: Identifier[622,626] name="kind"
        cases[0]: SwitchCase[632,659]
          test: Literal[637,645] value="string" raw="\"string\""
          consequent: ReturnStatement[650,659]
            argument: Literal[657,658] value=0 raw="0"
        cases[1]: SwitchCase[662,683]
          consequent: ReturnStatement[674,683]
            argument: Literal[681,682] value=0 raw="0"
        cases[2]: SwitchCase[686,714]
          test: Literal[691,700] value="string2" raw="\"string2\""
          consequent: ReturnStatement[705,714]
            argument: Literal[712,713] value=2 raw="2"
  body[5]: ForOfStatement[720,890]
    left: VariableDeclaration[725,735] kind="const"
      declarations: VariableDeclarator[731,735]
        id: Identifier[731,735] name="kind"
    right: ArrayExpression[739,792]
      elements[0]: Literal[740,748] value="object" raw="\"object\""
      elements[1]: Literal[750,758] value="string" raw="\"string\""
      elements[2]: Literal[760,768] value="number" raw="\"number\""
      elements[3]: Literal[770,771] value=3 raw="3"
      elements[4]: Literal[773,782] value="string2" raw="\"string2\""
      elements[5]: Literal[784,791] value="other" raw="\"other\""
    body: BlockStatement[794,890]
      body[0]: ExpressionStatement[797,873]
        expression: CallExpression[797,872]
          callee: MemberExpression[797,808]
            object: Identifier[797,804] name="console"
            property: Identifier[805,808] name="log"
          arguments[0]: CallExpression[809,821]
            callee: Identifier[809,815] name="kindOf"
            arguments: Identifier[816,820] name="kind"
          arguments[1]: CallExpression[823,837]
            callee: Identifier[823,831] name="trailing"
            arguments: Identifier[832,836] name="kind"
          arguments[2]: CallExpression[839,853]
            callee: Identifier[839,847] name="isObject"
            arguments: Identifier[848,852] name="kind"
          arguments[3]: CallExpression[855,871]
            callee: Identifier[855,865] name="laterMatch"
            arguments: Identifier[866,870] name="kind"
      body[1]: ExpressionStatement[875,888]
        expression: CallExpression[875,887]
          callee: Identifier[875,881] name="leafOf"
          arguments: Identifier[882,886] name="kind"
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
function trailing(kind) {
  switch (kind) {
    case "object":
      return 1;
    default:
      return 0;
    case "late":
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
  console.log(kindOf(kind), trailing(kind), isObject(kind), laterMatch(kind));
  leafOf(kind);
}
```

## prints {"mode":"minify"}: code

```
function kindOf(kind){switch(kind){case"object":return 1;case"string":case"number":case 3:return 0;default:return 0}}function trailing(kind){switch(kind){case"object":return 1;default:return 0;case"late":}}function isObject(kind){switch(kind){case"object":return true;default:return false}}function leafOf(kind){switch(kind){case"object":console.log("object");break;case"string":case"number":console.log("leaf");break;default:console.log("leaf")}}function laterMatch(kind){switch(kind){case"string":return 0;default:return 0;case"string2":return 2}}for(const kind of["object","string","number",3,"string2","other"]){console.log(kindOf(kind),trailing(kind),isObject(kind),laterMatch(kind));leafOf(kind)}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function kindOf(kind){return+("object"===kind)}function trailing(kind){switch(kind){case"object":return 1;default:return 0;case"late":}}function isObject(kind){return"object"===kind}function leafOf(kind){switch(kind){case"object":console.log("object");break;default:console.log("leaf")}}function laterMatch(kind){if(kind!=="string2")return 0;return 2}for(let kind of["object","string","number",3,"string2","other"])console.log(kindOf(kind),trailing(kind),isObject(kind),laterMatch(kind)),leafOf(kind);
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
function trailing(kind) {
	switch (kind) {
		case "object":
			return 1;
		default:
			return 0;
		case "late":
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
	console.log(kindOf(kind), trailing(kind), isObject(kind), laterMatch(kind));
	leafOf(kind);
}

```
