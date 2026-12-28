## tokenizes: tokens

```
function[0,8] name[9,16] ([16,17] name[17,22] )[22,23] {[24,25] if[27,29] ([30,31] name[31,36] .[36,37] name[37,46] )[46,47] return[48,54] null[55,59] ;[59,60] if[62,64] ([65,66] false[66,71] )[71,72] {[73,74] }[76,77] return[79,85] null[86,90] ;[90,91] }[92,93] name[94,101] .[101,102] name[102,105] ([105,106] name[106,113] ([113,114] {[114,115] name[116,125] :[125,126] true[127,131] }[132,133] )[133,134] ,[134,135] name[136,143] ([143,144] {[144,145] }[145,146] )[146,147] )[147,148] ;[148,149] function[150,158] name[159,166] ([166,167] name[167,172] )[172,173] {[174,175] if[177,179] ([180,181] name[181,186] .[186,187] name[187,192] )[192,193] return[194,200] string[201,208|202,207]="error" ;[208,209] if[211,213] ([214,215] num[215,216] )[216,217] ;[217,218] ;[220,221] if[223,225] ([226,227] name[227,232] .[232,233] name[233,241] )[241,242] return[243,249] string[250,261|251,260]="timed out" ;[261,262] return[264,270] string[271,280|272,279]="loading" ;[280,281] }[282,283] name[284,291] .[291,292] name[292,295] ([295,296] name[296,303] ([303,304] {[304,305] name[306,311] :[311,312] num[313,314] }[315,316] )[316,317] ,[317,318] name[319,326] ([326,327] {[327,328] name[329,337] :[337,338] num[339,340] }[341,342] )[342,343] ,[343,344] name[345,352] ([352,353] {[353,354] }[354,355] )[355,356] )[356,357] ;[357,358] function[359,367] name[368,374] ([374,375] name[375,380] )[380,381] {[382,383] if[385,387] ([388,389] name[389,394] .[394,395] name[395,400] )[400,401] throw[402,407] string[408,415|409,414]="error" ;[415,416] if[418,420] ([421,422] num[422,423] )[423,424] {[425,426] }[428,429] throw[431,436] string[437,444|438,443]="other" ;[444,445] }[446,447] try[448,451] {[452,453] name[455,461] ([461,462] {[462,463] }[463,464] )[464,465] ;[465,466] }[467,468] catch[469,474] ([475,476] name[476,481] )[481,482] {[483,484] name[486,493] .[493,494] name[494,497] ([497,498] name[498,503] )[503,504] ;[504,505] }[506,507] function[508,516] name[517,521] ([521,522] name[522,527] )[527,528] {[529,530] if[532,534] ([535,536] name[536,541] .[541,542] name[542,547] )[547,548] return[549,555] string[556,563|557,562]="error" ;[563,564] if[566,568] ([569,570] name[570,575] .[575,576] name[576,580] )[580,581] {[582,583] }[585,586] return[588,594] string[595,601|596,600]="kept" ;[601,602] }[603,604] name[605,612] .[612,613] name[613,616] ([616,617] name[617,621] ([621,622] {[622,623] name[624,628] :[628,629] num[630,631] }[632,633] )[633,634] )[634,635] ;[635,636] function[637,645] name[646,655] ([655,656] name[656,661] )[661,662] {[663,664] if[666,668] ([669,670] name[670,675] .[675,676] name[676,681] )[681,682] return[683,689] string[690,697|691,696]="error" ;[697,698] if[700,702] ([703,704] num[704,705] )[705,706] {[707,708] comment[711,732|713,732|711,713]// }[734,735] return[737,743] string[744,755|745,754]="commented" ;[755,756] }[757,758] name[759,766] .[766,767] name[767,770] ([770,771] name[771,780] ([780,781] {[781,782] }[782,783] )[783,784] )[784,785] ;[785,786] function[787,795] name[796,800] ([800,801] name[801,806] )[806,807] {[808,809] if[811,813] ([814,815] name[815,820] .[820,821] name[821,826] )[826,827] return[828,834] string[835,842|836,841]="error" ;[842,843] if[845,847] ([848,849] num[849,850] )[850,851] {[852,853] }[855,856] }[857,858] name[859,866] .[866,867] name[867,870] ([870,871] name[871,875] ([875,876] {[876,877] }[877,878] )[878,879] )[879,880] ;[880,881] end=882
```

## parses: tree

```
Program[0,882] sourceType="module"
  body[0]: FunctionDeclaration[0,93]
    id: Identifier[9,16] name="loading"
    params: Identifier[17,22] name="props"
    body: BlockStatement[24,93]
      body[0]: IfStatement[27,60]
        test: MemberExpression[31,46]
          object: Identifier[31,36] name="props"
          property: Identifier[37,46] name="pastDelay"
        consequent: ReturnStatement[48,60]
          argument: Literal[55,59] raw="null"
      body[1]: IfStatement[62,77]
        test: Literal[66,71] value=false raw="false"
        consequent: BlockStatement[73,77]
      body[2]: ReturnStatement[79,91]
        argument: Literal[86,90] raw="null"
  body[1]: ExpressionStatement[94,149]
    expression: CallExpression[94,148]
      callee: MemberExpression[94,105]
        object: Identifier[94,101] name="console"
        property: Identifier[102,105] name="log"
      arguments[0]: CallExpression[106,134]
        callee: Identifier[106,113] name="loading"
        arguments: ObjectExpression[114,133]
          properties: Property[116,131] kind="init"
            key: Identifier[116,125] name="pastDelay"
            value: Literal[127,131] value=true raw="true"
      arguments[1]: CallExpression[136,147]
        callee: Identifier[136,143] name="loading"
        arguments: ObjectExpression[144,146]
  body[2]: FunctionDeclaration[150,283]
    id: Identifier[159,166] name="chained"
    params: Identifier[167,172] name="props"
    body: BlockStatement[174,283]
      body[0]: IfStatement[177,209]
        test: MemberExpression[181,192]
          object: Identifier[181,186] name="props"
          property: Identifier[187,192] name="error"
        consequent: ReturnStatement[194,209]
          argument: Literal[201,208] value="error" raw="\"error\""
      body[1]: IfStatement[211,218]
        test: Literal[215,216] value=0 raw="0"
        consequent: EmptyStatement[217,218]
      body[2]: EmptyStatement[220,221]
      body[3]: IfStatement[223,262]
        test: MemberExpression[227,241]
          object: Identifier[227,232] name="props"
          property: Identifier[233,241] name="timedOut"
        consequent: ReturnStatement[243,262]
          argument: Literal[250,261] value="timed out" raw="\"timed out\""
      body[4]: ReturnStatement[264,281]
        argument: Literal[271,280] value="loading" raw="\"loading\""
  body[3]: ExpressionStatement[284,358]
    expression: CallExpression[284,357]
      callee: MemberExpression[284,295]
        object: Identifier[284,291] name="console"
        property: Identifier[292,295] name="log"
      arguments[0]: CallExpression[296,317]
        callee: Identifier[296,303] name="chained"
        arguments: ObjectExpression[304,316]
          properties: Property[306,314] kind="init"
            key: Identifier[306,311] name="error"
            value: Literal[313,314] value=1 raw="1"
      arguments[1]: CallExpression[319,343]
        callee: Identifier[319,326] name="chained"
        arguments: ObjectExpression[327,342]
          properties: Property[329,340] kind="init"
            key: Identifier[329,337] name="timedOut"
            value: Literal[339,340] value=1 raw="1"
      arguments[2]: CallExpression[345,356]
        callee: Identifier[345,352] name="chained"
        arguments: ObjectExpression[353,355]
  body[4]: FunctionDeclaration[359,447]
    id: Identifier[368,374] name="thrown"
    params: Identifier[375,380] name="props"
    body: BlockStatement[382,447]
      body[0]: IfStatement[385,416]
        test: MemberExpression[389,400]
          object: Identifier[389,394] name="props"
          property: Identifier[395,400] name="error"
        consequent: ThrowStatement[402,416]
          argument: Literal[408,415] value="error" raw="\"error\""
      body[1]: IfStatement[418,429]
        test: Literal[422,423] value=1 raw="1"
        consequent: BlockStatement[425,429]
      body[2]: ThrowStatement[431,445]
        argument: Literal[437,444] value="other" raw="\"other\""
  body[5]: TryStatement[448,507]
    block: BlockStatement[452,468]
      body: ExpressionStatement[455,466]
        expression: CallExpression[455,465]
          callee: Identifier[455,461] name="thrown"
          arguments: ObjectExpression[462,464]
    handler: CatchClause[469,507]
      param: Identifier[476,481] name="error"
      body: BlockStatement[483,507]
        body: ExpressionStatement[486,505]
          expression: CallExpression[486,504]
            callee: MemberExpression[486,497]
              object: Identifier[486,493] name="console"
              property: Identifier[494,497] name="log"
            arguments: Identifier[498,503] name="error"
  body[6]: FunctionDeclaration[508,604]
    id: Identifier[517,521] name="kept"
    params: Identifier[522,527] name="props"
    body: BlockStatement[529,604]
      body[0]: IfStatement[532,564]
        test: MemberExpression[536,547]
          object: Identifier[536,541] name="props"
          property: Identifier[542,547] name="error"
        consequent: ReturnStatement[549,564]
          argument: Literal[556,563] value="error" raw="\"error\""
      body[1]: IfStatement[566,586]
        test: MemberExpression[570,580]
          object: Identifier[570,575] name="props"
          property: Identifier[576,580] name="read"
        consequent: BlockStatement[582,586]
      body[2]: ReturnStatement[588,602]
        argument: Literal[595,601] value="kept" raw="\"kept\""
  body[7]: ExpressionStatement[605,636]
    expression: CallExpression[605,635]
      callee: MemberExpression[605,616]
        object: Identifier[605,612] name="console"
        property: Identifier[613,616] name="log"
      arguments: CallExpression[617,634]
        callee: Identifier[617,621] name="kept"
        arguments: ObjectExpression[622,633]
          properties: Property[624,631] kind="init"
            key: Identifier[624,628] name="read"
            value: Literal[630,631] value=1 raw="1"
  body[8]: FunctionDeclaration[637,758]
    id: Identifier[646,655] name="commented"
    params: Identifier[656,661] name="props"
    body: BlockStatement[663,758]
      body[0]: IfStatement[666,698]
        test: MemberExpression[670,681]
          object: Identifier[670,675] name="props"
          property: Identifier[676,681] name="error"
        consequent: ReturnStatement[683,698]
          argument: Literal[690,697] value="error" raw="\"error\""
      body[1]: IfStatement[700,735]
        test: Literal[704,705] value=0 raw="0"
        consequent: BlockStatement[707,735]
      body[2]: ReturnStatement[737,756]
        argument: Literal[744,755] value="commented" raw="\"commented\""
  body[9]: ExpressionStatement[759,786]
    expression: CallExpression[759,785]
      callee: MemberExpression[759,770]
        object: Identifier[759,766] name="console"
        property: Identifier[767,770] name="log"
      arguments: CallExpression[771,784]
        callee: Identifier[771,780] name="commented"
        arguments: ObjectExpression[781,783]
  body[10]: FunctionDeclaration[787,858]
    id: Identifier[796,800] name="last"
    params: Identifier[801,806] name="props"
    body: BlockStatement[808,858]
      body[0]: IfStatement[811,843]
        test: MemberExpression[815,826]
          object: Identifier[815,820] name="props"
          property: Identifier[821,826] name="error"
        consequent: ReturnStatement[828,843]
          argument: Literal[835,842] value="error" raw="\"error\""
      body[1]: IfStatement[845,856]
        test: Literal[849,850] value=0 raw="0"
        consequent: BlockStatement[852,856]
  body[11]: ExpressionStatement[859,881]
    expression: CallExpression[859,880]
      callee: MemberExpression[859,870]
        object: Identifier[859,866] name="console"
        property: Identifier[867,870] name="log"
      arguments: CallExpression[871,879]
        callee: Identifier[871,875] name="last"
        arguments: ObjectExpression[876,878]
```

## prints {"mode":"beautify"}: code

```
function loading(props) {
  if (props.pastDelay) return null;
  if (false) {}
  return null;
}
console.log(loading({ pastDelay: true }), loading({}));
function chained(props) {
  if (props.error) return "error";
  if (0) ;
  if (props.timedOut) return "timed out";
  return "loading";
}
console.log(chained({ error: 1 }), chained({ timedOut: 1 }), chained({}));
function thrown(props) {
  if (props.error) throw "error";
  if (1) {}
  throw "other";
}
try {
  thrown({});
} catch (error) {
  console.log(error);
}
function kept(props) {
  if (props.error) return "error";
  if (props.read) {}
  return "kept";
}
console.log(kept({ read: 1 }));
function commented(props) {
  if (props.error) return "error";
  if (0) {}
  return "commented";
}
console.log(commented({}));
function last(props) {
  if (props.error) return "error";
  if (0) {}
}
console.log(last({}));
```

## prints {"mode":"minify"}: code

```
function loading(props){if(props.pastDelay)return null;if(false){}return null}console.log(loading({pastDelay:true}),loading({}));function chained(props){if(props.error)return"error";if(0);if(props.timedOut)return"timed out";return"loading"}console.log(chained({error:1}),chained({timedOut:1}),chained({}));function thrown(props){if(props.error)throw"error";if(1){}throw"other"}try{thrown({})}catch(error){console.log(error)}function kept(props){if(props.error)return"error";if(props.read){}return"kept"}console.log(kept({read:1}));function commented(props){if(props.error)return"error";if(0){}return"commented"}console.log(commented({}));function last(props){if(props.error)return"error";if(0){}}console.log(last({}));
```

## prints {"mode":"copy"}: code

```
function loading(props) {
	if (props.pastDelay) return null;
	if (false) {
	}
	return null;
}
console.log(loading({ pastDelay: true }), loading({}));
function chained(props) {
	if (props.error) return "error";
	if (0);
	;
	if (props.timedOut) return "timed out";
	return "loading";
}
console.log(chained({ error: 1 }), chained({ timedOut: 1 }), chained({}));
function thrown(props) {
	if (props.error) throw "error";
	if (1) {
	}
	throw "other";
}
try {
	thrown({});
} catch (error) {
	console.log(error);
}
function kept(props) {
	if (props.error) return "error";
	if (props.read) {
	}
	return "kept";
}
console.log(kept({ read: 1 }));
function commented(props) {
	if (props.error) return "error";
	if (0) {
		// a comment keeps it
	}
	return "commented";
}
console.log(commented({}));
function last(props) {
	if (props.error) return "error";
	if (0) {
	}
}
console.log(last({}));

```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function loading(props){return props.pastDelay,null}console.log(loading({pastDelay:!0}),loading({}));function chained(props){return props.error?"error":props.timedOut?"timed out":"loading"}console.log(chained({error:1}),chained({timedOut:1}),chained({}));function thrown(props){throw props.error?"error":"other"}try{thrown({})}catch(error){console.log(error)}function kept(props){if(props.error)return"error";props.read;return"kept"}console.log(kept({read:1}));function commented(props){return props.error?"error":"commented"}console.log(commented({}));function last(props){if(props.error)return"error"}console.log(last({}));
```
