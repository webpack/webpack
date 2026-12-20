## tokenizes: tokens

```
function[0,8] name[9,16] ([16,17] name[17,22] ,[22,23] name[24,27] ,[27,28] name[29,36] ,[36,37] name[38,43] ,[43,44] name[45,49] )[49,50] {[51,52] name[54,57] name[58,63] =[64,65] num[66,67] ;[67,68] if[70,72] ([73,74] name[74,81] )[81,82] {[83,84] if[87,89] ([90,91] name[91,96] )[96,97] {[98,99] name[103,110] .[110,111] name[111,114] ([114,115] string[115,122|116,121]="first" ,[122,123] name[124,129] )[129,130] ;[130,131] if[135,137] ([138,139] name[139,144] </>/<=/>=[145,146] num[147,148] )[148,149] name[150,155] ++/--[155,157] ;[157,158] if[162,164] ([165,166] name[166,170] ([170,171] name[171,176] )[176,177] )[177,178] name[179,184] ++/--[184,186] ;[186,187] }[190,191] else[192,196] if[197,199] ([200,201] name[201,206] </>/<=/>=[207,208] num[209,210] )[210,211] name[212,217] ++/--[217,219] ;[219,220] }[222,223] for[225,228] ([229,230] ;[230,231] name[232,237] </>/<=/>=[238,239] name[240,243] ;[243,244] ++/--[245,247] name[247,252] )[252,253] name[254,261] .[261,262] name[262,265] ([265,266] string[266,272|267,271]="tick" ,[272,273] name[274,279] )[279,280] ;[280,281] }[282,283] function[285,293] name[294,300] ([300,301] name[301,306] ,[306,307] name[308,311] ,[311,312] name[313,318] )[318,319] {[320,321] name[323,326] name[327,332] ;[332,333] if[335,337] ([338,339] name[339,344] )[344,345] name[346,351] =[352,353] name[354,359] ;[359,360] else[362,366] {[367,368] name[371,376] =[377,378] name[379,382] ;[382,383] if[386,388] ([389,390] name[390,395] )[395,396] name[397,402] =[403,404] name[405,409] .[409,410] name[410,415] ([415,416] name[416,421] )[421,422] ;[422,423] else[426,430] name[431,436] =[437,438] name[439,443] .[443,444] name[444,448] ([448,449] name[449,454] )[454,455] ;[455,456] }[458,459] return[461,467] name[468,473] ;[473,474] }[475,476] for[478,481] ([482,483] const[483,488] name[489,494] name[495,497] [[498,499] num[499,500] ,[500,501] num[502,503] ][503,504] )[504,505] {[506,507] for[509,512] ([513,514] const[514,519] name[520,527] name[528,530] [[531,532] false[532,537] ,[537,538] true[539,543] ][543,544] )[544,545] {[546,547] for[550,553] ([554,555] const[555,560] name[561,566] name[567,569] [[570,571] false[571,576] ,[576,577] true[578,582] ][582,583] )[583,584] {[585,586] name[590,597] ([597,598] name[598,603] ,[603,604] num[605,606] ,[606,607] name[608,615] ,[615,616] name[617,622] ,[622,623] name[624,629] =>[630,632] name[633,638] ==/!=/===/!==[639,642] num[643,644] )[644,645] ;[645,646] name[650,657] .[657,658] name[658,661] ([661,662] name[662,668] ([668,669] name[669,674] ,[674,675] num[676,679] ,[679,680] name[681,686] )[686,687] )[687,688] ;[688,689] }[692,693] }[695,696] }[697,698] end=699
```

## parses: tree

```
Program[0,699] sourceType="module"
  body[0]: FunctionDeclaration[0,283]
    id: Identifier[9,16] name="collect"
    params[0]: Identifier[17,22] name="start"
    params[1]: Identifier[24,27] name="end"
    params[2]: Identifier[29,36] name="include"
    params[3]: Identifier[38,43] name="round"
    params[4]: Identifier[45,49] name="skip"
    body: BlockStatement[51,283]
      body[0]: VariableDeclaration[54,68] kind="let"
        declarations: VariableDeclarator[58,67]
          id: Identifier[58,63] name="index"
          init: Literal[66,67] value=0 raw="0"
      body[1]: IfStatement[70,223]
        test: Identifier[74,81] name="include"
        consequent: BlockStatement[83,223]
          body: IfStatement[87,220]
            test: Identifier[91,96] name="round"
            consequent: BlockStatement[98,191]
              body[0]: ExpressionStatement[103,131]
                expression: CallExpression[103,130]
                  callee: MemberExpression[103,114]
                    object: Identifier[103,110] name="console"
                    property: Identifier[111,114] name="log"
                  arguments[0]: Literal[115,122] value="first" raw="\"first\""
                  arguments[1]: Identifier[124,129] name="start"
              body[1]: IfStatement[135,158]
                test: BinaryExpression[139,148] operator="<"
                  left: Identifier[139,144] name="start"
                  right: Literal[147,148] value=1 raw="1"
                consequent: ExpressionStatement[150,158]
                  expression: UpdateExpression[150,157] operator="++"
                    argument: Identifier[150,155] name="index"
              body[2]: IfStatement[162,187]
                test: CallExpression[166,177]
                  callee: Identifier[166,170] name="skip"
                  arguments: Identifier[171,176] name="index"
                consequent: ExpressionStatement[179,187]
                  expression: UpdateExpression[179,186] operator="++"
                    argument: Identifier[179,184] name="index"
            alternate: IfStatement[197,220]
              test: BinaryExpression[201,210] operator="<"
                left: Identifier[201,206] name="start"
                right: Literal[209,210] value=1 raw="1"
              consequent: ExpressionStatement[212,220]
                expression: UpdateExpression[212,219] operator="++"
                  argument: Identifier[212,217] name="index"
      body[2]: ForStatement[225,281]
        test: BinaryExpression[232,243] operator="<"
          left: Identifier[232,237] name="index"
          right: Identifier[240,243] name="end"
        update: UpdateExpression[245,252] prefix operator="++"
          argument: Identifier[247,252] name="index"
        body: ExpressionStatement[254,281]
          expression: CallExpression[254,280]
            callee: MemberExpression[254,265]
              object: Identifier[254,261] name="console"
              property: Identifier[262,265] name="log"
            arguments[0]: Literal[266,272] value="tick" raw="\"tick\""
            arguments[1]: Identifier[274,279] name="index"
  body[1]: FunctionDeclaration[285,476]
    id: Identifier[294,300] name="adjust"
    params[0]: Identifier[301,306] name="start"
    params[1]: Identifier[308,311] name="end"
    params[2]: Identifier[313,318] name="round"
    body: BlockStatement[320,476]
      body[0]: VariableDeclaration[323,333] kind="let"
        declarations: VariableDeclarator[327,332]
          id: Identifier[327,332] name="value"
      body[1]: IfStatement[335,459]
        test: Identifier[339,344] name="start"
        consequent: ExpressionStatement[346,360]
          expression: AssignmentExpression[346,359] operator="="
            left: Identifier[346,351] name="value"
            right: Identifier[354,359] name="start"
        alternate: BlockStatement[367,459]
          body[0]: ExpressionStatement[371,383]
            expression: AssignmentExpression[371,382] operator="="
              left: Identifier[371,376] name="value"
              right: Identifier[379,382] name="end"
          body[1]: IfStatement[386,456]
            test: Identifier[390,395] name="round"
            consequent: ExpressionStatement[397,423]
              expression: AssignmentExpression[397,422] operator="="
                left: Identifier[397,402] name="value"
                right: CallExpression[405,422]
                  callee: MemberExpression[405,415]
                    object: Identifier[405,409] name="Math"
                    property: Identifier[410,415] name="round"
                  arguments: Identifier[416,421] name="value"
            alternate: ExpressionStatement[431,456]
              expression: AssignmentExpression[431,455] operator="="
                left: Identifier[431,436] name="value"
                right: CallExpression[439,455]
                  callee: MemberExpression[439,448]
                    object: Identifier[439,443] name="Math"
                    property: Identifier[444,448] name="ceil"
                  arguments: Identifier[449,454] name="value"
      body[2]: ReturnStatement[461,474]
        argument: Identifier[468,473] name="value"
  body[2]: ForOfStatement[478,698]
    left: VariableDeclaration[483,494] kind="const"
      declarations: VariableDeclarator[489,494]
        id: Identifier[489,494] name="start"
    right: ArrayExpression[498,504]
      elements[0]: Literal[499,500] value=0 raw="0"
      elements[1]: Literal[502,503] value=1 raw="1"
    body: BlockStatement[506,698]
      body: ForOfStatement[509,696]
        left: VariableDeclaration[514,527] kind="const"
          declarations: VariableDeclarator[520,527]
            id: Identifier[520,527] name="include"
        right: ArrayExpression[531,544]
          elements[0]: Literal[532,537] value=false raw="false"
          elements[1]: Literal[539,543] value=true raw="true"
        body: BlockStatement[546,696]
          body: ForOfStatement[550,693]
            left: VariableDeclaration[555,566] kind="const"
              declarations: VariableDeclarator[561,566]
                id: Identifier[561,566] name="round"
            right: ArrayExpression[570,583]
              elements[0]: Literal[571,576] value=false raw="false"
              elements[1]: Literal[578,582] value=true raw="true"
            body: BlockStatement[585,693]
              body[0]: ExpressionStatement[590,646]
                expression: CallExpression[590,645]
                  callee: Identifier[590,597] name="collect"
                  arguments[0]: Identifier[598,603] name="start"
                  arguments[1]: Literal[605,606] value=3 raw="3"
                  arguments[2]: Identifier[608,615] name="include"
                  arguments[3]: Identifier[617,622] name="round"
                  arguments[4]: ArrowFunctionExpression[624,644] expression
                    params: Identifier[624,629] name="index"
                    body: BinaryExpression[633,644] operator="==="
                      left: Identifier[633,638] name="index"
                      right: Literal[643,644] value=1 raw="1"
              body[1]: ExpressionStatement[650,689]
                expression: CallExpression[650,688]
                  callee: MemberExpression[650,661]
                    object: Identifier[650,657] name="console"
                    property: Identifier[658,661] name="log"
                  arguments: CallExpression[662,687]
                    callee: Identifier[662,668] name="adjust"
                    arguments[0]: Identifier[669,674] name="start"
                    arguments[1]: Literal[676,679] value=1.3 raw="1.3"
                    arguments[2]: Identifier[681,686] name="round"
```

## prints {"mode":"beautify"}: code

```
function collect(start, end, include, round, skip) {
  let index = 0;
  if (include) {
    if (round) {
      console.log("first", start);
      if (start < 1) index++;
      if (skip(index)) index++;
    } else if (start < 1) index++;
  }
  for (;index < end; ++index) console.log("tick", index);
}

function adjust(start, end, round) {
  let value;
  if (start) value = start; else {
    value = end;
    if (round) value = Math.round(value); else value = Math.ceil(value);
  }
  return value;
}

for (const start of [0, 1]) {
  for (const include of [false, true]) {
    for (const round of [false, true]) {
      collect(start, 3, include, round, (index) => index === 1);
      console.log(adjust(start, 1.3, round));
    }
  }
}
```

## prints {"mode":"minify"}: code

```
function collect(start,end,include,round,skip){let index=0;if(include){if(round){console.log("first",start);if(start<1)index++;if(skip(index))index++}else if(start<1)index++}for(;index<end;++index)console.log("tick",index)}function adjust(start,end,round){let value;if(start)value=start;else{value=end;if(round)value=Math.round(value);else value=Math.ceil(value)}return value}for(const start of[0,1]){for(const include of[false,true]){for(const round of[false,true]){collect(start,3,include,round,index=>index===1);console.log(adjust(start,1.3,round))}}}
```

## prints {"mode":"minify","compress":{"passes":2},"module":true,"mangle":false}: code

```
function collect(start,end,include,round,skip){let index=0;if(include)round?(console.log("first",start),start<1&&index++,skip(index)&&index++):start<1&&index++;for(;index<end;++index)console.log("tick",index)}function adjust(start,end,round){let value;return start?value=start:(value=end,value=round?Math.round(value):Math.ceil(value)),value}for(let start of[0,1])for(let include of[!1,!0])for(let round of[!1,!0])collect(start,3,include,round,index=>index===1),console.log(adjust(start,1.3,round));
```

## prints {"mode":"copy"}: code

```
function collect(start, end, include, round, skip) {
	let index = 0;
	if (include) {
		if (round) {
			console.log("first", start);
			if (start < 1) index++;
			if (skip(index)) index++;
		} else if (start < 1) index++;
	}
	for (; index < end; ++index) console.log("tick", index);
}

function adjust(start, end, round) {
	let value;
	if (start) value = start;
	else {
		value = end;
		if (round) value = Math.round(value);
		else value = Math.ceil(value);
	}
	return value;
}

for (const start of [0, 1]) {
	for (const include of [false, true]) {
		for (const round of [false, true]) {
			collect(start, 3, include, round, index => index === 1);
			console.log(adjust(start, 1.3, round));
		}
	}
}

```
