## tokenizes: tokens

```
const[0,5] name[6,10] =[11,12] {[13,14] }[14,15] ;[15,16] function[17,25] name[26,31] ([31,32] name[32,36] ,[36,37] name[38,42] )[42,43] {[44,45] switch[47,53] ([54,55] name[55,59] )[59,60] {[61,62] case[65,69] num[70,71] :[71,72] break[76,81] ;[81,82] default[85,92] :[92,93] {[94,95] if[99,101] ([102,103] !/~[103,104] name[104,108] )[108,109] name[110,114] .[114,115] name[115,120] =[121,122] name[123,127] ;[127,128] else[132,136] return[137,143] string[144,150|145,149]="ends" ;[150,151] }[154,155] }[157,158] }[159,160] function[161,169] name[170,176] ([176,177] name[177,181] ,[181,182] name[183,187] )[187,188] {[189,190] const[192,197] name[198,203] =[204,205] num[206,207] ;[207,208] switch[210,216] ([217,218] name[218,222] )[222,223] {[224,225] case[228,232] num[233,234] :[234,235] break[239,244] ;[244,245] default[248,255] :[255,256] switch[260,266] ([267,268] name[268,273] )[273,274] {[275,276] case[281,285] num[286,287] :[287,288] if[294,296] ([297,298] !/~[298,299] name[299,303] )[303,304] name[305,309] .[309,310] name[310,316] =[317,318] name[319,323] ;[323,324] else[330,334] return[335,341] string[342,348|343,347]="ends" ;[348,349] }[353,354] }[356,357] }[358,359] name[360,367] .[367,368] name[368,371] ([371,372] name[372,377] ([377,378] num[378,379] ,[379,380] num[381,382] )[382,383] ,[383,384] name[385,389] .[389,390] name[390,399] ([399,400] name[400,404] )[404,405] ,[405,406] name[407,413] ([413,414] num[414,415] ,[415,416] num[417,418] )[418,419] ,[419,420] name[421,425] .[425,426] name[426,435] ([435,436] name[436,440] )[440,441] )[441,442] ;[442,443] name[444,451] .[451,452] name[452,455] ([455,456] name[456,461] ([461,462] num[462,463] ,[463,464] num[465,466] )[466,467] ,[467,468] name[469,475] ([475,476] num[476,477] ,[477,478] num[479,480] )[480,481] ,[481,482] name[483,487] .[487,488] name[488,497] ([497,498] name[498,502] )[502,503] )[503,504] ;[504,505] name[506,513] .[513,514] name[514,517] ([517,518] name[518,523] ([523,524] num[524,525] ,[525,526] num[527,528] )[528,529] ,[529,530] name[531,537] ([537,538] num[538,539] ,[539,540] num[541,542] )[542,543] ,[543,544] name[545,549] .[549,550] name[550,559] ([559,560] name[560,564] )[564,565] )[565,566] ;[566,567] end=568
```

## parses: tree

```
Program[0,568] sourceType="module"
  body[0]: VariableDeclaration[0,16] kind="const"
    declarations: VariableDeclarator[6,15]
      id: Identifier[6,10] name="seen"
      init: ObjectExpression[13,15]
  body[1]: FunctionDeclaration[17,160]
    id: Identifier[26,31] name="block"
    params[0]: Identifier[32,36] name="kind"
    params[1]: Identifier[38,42] name="ends"
    body: BlockStatement[44,160]
      body: SwitchStatement[47,158]
        discriminant: Identifier[55,59] name="kind"
        cases[0]: SwitchCase[65,82]
          test: Literal[70,71] value=1 raw="1"
          consequent: BreakStatement[76,82]
        cases[1]: SwitchCase[85,155]
          consequent: BlockStatement[94,155]
            body: IfStatement[99,151]
              test: UnaryExpression[103,108] prefix operator="!"
                argument: Identifier[104,108] name="ends"
              consequent: ExpressionStatement[110,128]
                expression: AssignmentExpression[110,127] operator="="
                  left: MemberExpression[110,120]
                    object: Identifier[110,114] name="seen"
                    property: Identifier[115,120] name="block"
                  right: Identifier[123,127] name="kind"
              alternate: ReturnStatement[137,151]
                argument: Literal[144,150] value="ends" raw="\"ends\""
  body[2]: FunctionDeclaration[161,359]
    id: Identifier[170,176] name="nested"
    params[0]: Identifier[177,181] name="kind"
    params[1]: Identifier[183,187] name="ends"
    body: BlockStatement[189,359]
      body[0]: VariableDeclaration[192,208] kind="const"
        declarations: VariableDeclarator[198,207]
          id: Identifier[198,203] name="known"
          init: Literal[206,207] value=2 raw="2"
      body[1]: SwitchStatement[210,357]
        discriminant: Identifier[218,222] name="kind"
        cases[0]: SwitchCase[228,245]
          test: Literal[233,234] value=1 raw="1"
          consequent: BreakStatement[239,245]
        cases[1]: SwitchCase[248,354]
          consequent: SwitchStatement[260,354]
            discriminant: Identifier[268,273] name="known"
            cases: SwitchCase[281,349]
              test: Literal[286,287] value=2 raw="2"
              consequent: IfStatement[294,349]
                test: UnaryExpression[298,303] prefix operator="!"
                  argument: Identifier[299,303] name="ends"
                consequent: ExpressionStatement[305,324]
                  expression: AssignmentExpression[305,323] operator="="
                    left: MemberExpression[305,316]
                      object: Identifier[305,309] name="seen"
                      property: Identifier[310,316] name="nested"
                    right: Identifier[319,323] name="kind"
                alternate: ReturnStatement[335,349]
                  argument: Literal[342,348] value="ends" raw="\"ends\""
  body[3]: ExpressionStatement[360,443]
    expression: CallExpression[360,442]
      callee: MemberExpression[360,371]
        object: Identifier[360,367] name="console"
        property: Identifier[368,371] name="log"
      arguments[0]: CallExpression[372,383]
        callee: Identifier[372,377] name="block"
        arguments[0]: Literal[378,379] value=1 raw="1"
        arguments[1]: Literal[381,382] value=0 raw="0"
      arguments[1]: CallExpression[385,405]
        callee: MemberExpression[385,399]
          object: Identifier[385,389] name="JSON"
          property: Identifier[390,399] name="stringify"
        arguments: Identifier[400,404] name="seen"
      arguments[2]: CallExpression[407,419]
        callee: Identifier[407,413] name="nested"
        arguments[0]: Literal[414,415] value=1 raw="1"
        arguments[1]: Literal[417,418] value=0 raw="0"
      arguments[3]: CallExpression[421,441]
        callee: MemberExpression[421,435]
          object: Identifier[421,425] name="JSON"
          property: Identifier[426,435] name="stringify"
        arguments: Identifier[436,440] name="seen"
  body[4]: ExpressionStatement[444,505]
    expression: CallExpression[444,504]
      callee: MemberExpression[444,455]
        object: Identifier[444,451] name="console"
        property: Identifier[452,455] name="log"
      arguments[0]: CallExpression[456,467]
        callee: Identifier[456,461] name="block"
        arguments[0]: Literal[462,463] value=2 raw="2"
        arguments[1]: Literal[465,466] value=1 raw="1"
      arguments[1]: CallExpression[469,481]
        callee: Identifier[469,475] name="nested"
        arguments[0]: Literal[476,477] value=2 raw="2"
        arguments[1]: Literal[479,480] value=1 raw="1"
      arguments[2]: CallExpression[483,503]
        callee: MemberExpression[483,497]
          object: Identifier[483,487] name="JSON"
          property: Identifier[488,497] name="stringify"
        arguments: Identifier[498,502] name="seen"
  body[5]: ExpressionStatement[506,567]
    expression: CallExpression[506,566]
      callee: MemberExpression[506,517]
        object: Identifier[506,513] name="console"
        property: Identifier[514,517] name="log"
      arguments[0]: CallExpression[518,529]
        callee: Identifier[518,523] name="block"
        arguments[0]: Literal[524,525] value=3 raw="3"
        arguments[1]: Literal[527,528] value=0 raw="0"
      arguments[1]: CallExpression[531,543]
        callee: Identifier[531,537] name="nested"
        arguments[0]: Literal[538,539] value=4 raw="4"
        arguments[1]: Literal[541,542] value=0 raw="0"
      arguments[2]: CallExpression[545,565]
        callee: MemberExpression[545,559]
          object: Identifier[545,549] name="JSON"
          property: Identifier[550,559] name="stringify"
        arguments: Identifier[560,564] name="seen"
```

## prints {"mode":"beautify"}: code

```
const seen = {};
function block(kind, ends) {
  switch (kind) {
    case 1:
      break;
    default: {
      if (!ends) seen.block = kind; else return "ends";
    }
  }
}
function nested(kind, ends) {
  const known = 2;
  switch (kind) {
    case 1:
      break;
    default:
      switch (known) {
        case 2:
          if (!ends) seen.nested = kind; else return "ends";
      }
  }
}
console.log(
  block(1, 0),
  JSON.stringify(seen),
  nested(1, 0),
  JSON.stringify(seen)
);
console.log(block(2, 1), nested(2, 1), JSON.stringify(seen));
console.log(block(3, 0), nested(4, 0), JSON.stringify(seen));
```

## prints {"mode":"minify"}: code

```
const seen={};function block(kind,ends){switch(kind){case 1:break;default:{if(!ends)seen.block=kind;else return"ends"}}}function nested(kind,ends){const known=2;switch(kind){case 1:break;default:switch(known){case 2:if(!ends)seen.nested=kind;else return"ends"}}}console.log(block(1,0),JSON.stringify(seen),nested(1,0),JSON.stringify(seen));console.log(block(2,1),nested(2,1),JSON.stringify(seen));console.log(block(3,0),nested(4,0),JSON.stringify(seen));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
const seen={};function block(kind,ends){if(kind!==1){if(ends)return"ends";seen.block=kind}}function nested(kind,ends){if(kind!==1){if(ends)return"ends";seen.nested=kind}}console.log(block(1,0),JSON.stringify(seen),nested(1,0),JSON.stringify(seen));console.log(block(2,1),nested(2,1),JSON.stringify(seen));console.log(block(3,0),nested(4,0),JSON.stringify(seen));
```

## prints {"mode":"copy"}: code

```
const seen = {};
function block(kind, ends) {
	switch (kind) {
		case 1:
			break;
		default: {
			if (!ends) seen.block = kind;
			else return "ends";
		}
	}
}
function nested(kind, ends) {
	const known = 2;
	switch (kind) {
		case 1:
			break;
		default:
			switch (known) {
				case 2:
					if (!ends) seen.nested = kind;
					else return "ends";
			}
	}
}
console.log(block(1, 0), JSON.stringify(seen), nested(1, 0), JSON.stringify(seen));
console.log(block(2, 1), nested(2, 1), JSON.stringify(seen));
console.log(block(3, 0), nested(4, 0), JSON.stringify(seen));

```
