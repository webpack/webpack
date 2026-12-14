## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] var[14,17] name[18,24] =[25,26] {[27,28] name[30,37] ([37,38] )[38,39] {[40,41] name[44,47] .[47,48] name[48,52] ([52,53] string[53,62|54,61]="valueOf" )[62,63] ;[63,64] return[67,73] num[74,75] ;[75,76] }[78,79] ,[79,80] name[82,90] ([90,91] )[91,92] {[93,94] name[97,100] .[100,101] name[101,105] ([105,106] string[106,116|107,115]="toString" )[116,117] ;[117,118] return[121,127] string[128,134|129,133]="text" ;[134,135] }[137,138] }[139,140] ;[140,141] function[142,150] name[151,155] ([155,156] name[156,161] )[161,162] {[163,164] return[166,172] string[173,175|174,174]="" +/-[176,177] name[178,183] +/-[184,185] string[186,190|187,189]="px" ;[190,191] }[192,193] function[194,202] name[203,207] ([207,208] name[208,212] )[212,213] {[214,215] return[217,223] string[224,226|225,225]="" +/-[227,228] name[229,233] ([233,234] )[234,235] +/-[236,237] string[238,241|239,240]="!" ;[241,242] }[243,244] function[245,253] name[254,258] ([258,259] name[259,264] ,[264,265] name[266,271] )[271,272] {[273,274] return[276,282] [[283,284] string[287,289|288,288]="" +/-[290,291] name[292,297] +/-[298,299] name[300,305] ,[305,306] string[309,311|310,310]="" +/-[312,313] name[314,319] +/-[320,321] num[322,323] ,[323,324] string[327,329|328,328]="" +/-[330,331] name[332,337] +/-[338,339] string[340,342|341,341]="" ,[342,343] string[346,348|347,347]="" +/-[349,350] ([351,352] name[352,357] +/-[358,359] name[360,365] )[365,366] +/-[367,368] string[369,372|370,371]="c" ,[372,373] string[376,378|377,377]="" +/-[379,380] ([381,382] name[382,387] ?[388,389] num[390,391] :[392,393] num[394,395] )[395,396] +/-[397,398] string[399,402|400,401]="c" ][404,405] ;[405,406] }[407,408] name[409,416] .[416,417] name[417,420] ([420,421] name[423,427] ([427,428] num[428,429] )[429,430] ,[430,431] name[433,437] ([437,438] name[438,444] )[444,445] ,[445,446] name[448,452] ([452,453] ([453,454] )[454,455] =>[456,458] num[459,460] )[460,461] ,[461,462] name[464,468] ([468,469] num[469,470] ,[470,471] num[472,473] )[473,474] ,[474,475] name[477,481] ([481,482] name[482,488] ,[488,489] num[490,491] )[491,492] ,[492,493] name[495,498] )[499,500] ;[500,501] end=502
```

## parses: tree

```
Program[0,502] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: VariableDeclaration[14,141] kind="var"
    declarations: VariableDeclarator[18,140]
      id: Identifier[18,24] name="object"
      init: ObjectExpression[27,140]
        properties[0]: Property[30,79] method kind="init"
          key: Identifier[30,37] name="valueOf"
          value: FunctionExpression[37,79]
            body: BlockStatement[40,79]
              body[0]: ExpressionStatement[44,64]
                expression: CallExpression[44,63]
                  callee: MemberExpression[44,52]
                    object: Identifier[44,47] name="log"
                    property: Identifier[48,52] name="push"
                  arguments: Literal[53,62] value="valueOf" raw="\"valueOf\""
              body[1]: ReturnStatement[67,76]
                argument: Literal[74,75] value=2 raw="2"
        properties[1]: Property[82,138] method kind="init"
          key: Identifier[82,90] name="toString"
          value: FunctionExpression[90,138]
            body: BlockStatement[93,138]
              body[0]: ExpressionStatement[97,118]
                expression: CallExpression[97,117]
                  callee: MemberExpression[97,105]
                    object: Identifier[97,100] name="log"
                    property: Identifier[101,105] name="push"
                  arguments: Literal[106,116] value="toString" raw="\"toString\""
              body[1]: ReturnStatement[121,135]
                argument: Literal[128,134] value="text" raw="\"text\""
  body[2]: FunctionDeclaration[142,193]
    id: Identifier[151,155] name="size"
    params: Identifier[156,161] name="value"
    body: BlockStatement[163,193]
      body: ReturnStatement[166,191]
        argument: BinaryExpression[173,190] operator="+"
          left: BinaryExpression[173,183] operator="+"
            left: Literal[173,175] raw="\"\""
            right: Identifier[178,183] name="value"
          right: Literal[186,190] value="px" raw="\"px\""
  body[3]: FunctionDeclaration[194,244]
    id: Identifier[203,207] name="call"
    params: Identifier[208,212] name="read"
    body: BlockStatement[214,244]
      body: ReturnStatement[217,242]
        argument: BinaryExpression[224,241] operator="+"
          left: BinaryExpression[224,235] operator="+"
            left: Literal[224,226] raw="\"\""
            right: CallExpression[229,235]
              callee: Identifier[229,233] name="read"
          right: Literal[238,241] value="!" raw="\"!\""
  body[4]: FunctionDeclaration[245,408]
    id: Identifier[254,258] name="kept"
    params[0]: Identifier[259,264] name="value"
    params[1]: Identifier[266,271] name="other"
    body: BlockStatement[273,408]
      body: ReturnStatement[276,406]
        argument: ArrayExpression[283,405]
          elements[0]: BinaryExpression[287,305] operator="+"
            left: BinaryExpression[287,297] operator="+"
              left: Literal[287,289] raw="\"\""
              right: Identifier[292,297] name="value"
            right: Identifier[300,305] name="other"
          elements[1]: BinaryExpression[309,323] operator="+"
            left: BinaryExpression[309,319] operator="+"
              left: Literal[309,311] raw="\"\""
              right: Identifier[314,319] name="value"
            right: Literal[322,323] value=1 raw="1"
          elements[2]: BinaryExpression[327,342] operator="+"
            left: BinaryExpression[327,337] operator="+"
              left: Literal[327,329] raw="\"\""
              right: Identifier[332,337] name="value"
            right: Literal[340,342] raw="\"\""
          elements[3]: BinaryExpression[346,372] operator="+"
            left: BinaryExpression[346,366] operator="+"
              left: Literal[346,348] raw="\"\""
              right: BinaryExpression[352,365] operator="+"
                left: Identifier[352,357] name="value"
                right: Identifier[360,365] name="other"
            right: Literal[369,372] value="c" raw="\"c\""
          elements[4]: BinaryExpression[376,402] operator="+"
            left: BinaryExpression[376,396] operator="+"
              left: Literal[376,378] raw="\"\""
              right: ConditionalExpression[382,395]
                test: Identifier[382,387] name="value"
                consequent: Literal[390,391] value=1 raw="1"
                alternate: Literal[394,395] value=2 raw="2"
            right: Literal[399,402] value="c" raw="\"c\""
  body[5]: ExpressionStatement[409,501]
    expression: CallExpression[409,500]
      callee: MemberExpression[409,420]
        object: Identifier[409,416] name="console"
        property: Identifier[417,420] name="log"
      arguments[0]: CallExpression[423,430]
        callee: Identifier[423,427] name="size"
        arguments: Literal[428,429] value=3 raw="3"
      arguments[1]: CallExpression[433,445]
        callee: Identifier[433,437] name="size"
        arguments: Identifier[438,444] name="object"
      arguments[2]: CallExpression[448,461]
        callee: Identifier[448,452] name="call"
        arguments: ArrowFunctionExpression[453,460] expression
          body: Literal[459,460] value=4 raw="4"
      arguments[3]: CallExpression[464,474]
        callee: Identifier[464,468] name="kept"
        arguments[0]: Literal[469,470] value=1 raw="1"
        arguments[1]: Literal[472,473] value=2 raw="2"
      arguments[4]: CallExpression[477,492]
        callee: Identifier[477,481] name="kept"
        arguments[0]: Identifier[482,488] name="object"
        arguments[1]: Literal[490,491] value=1 raw="1"
      arguments[5]: Identifier[495,498] name="log"
```

## prints {"mode":"beautify"}: code

```
var log = [];
var object =
  {
    valueOf() {
      log.push("valueOf");
      return 2;
    },
    toString() {
      log.push("toString");
      return "text";
    }
  };
function size(value) {
  return "" + value + "px";
}
function call(read) {
  return "" + read() + "!";
}
function kept(value, other) {
  return [
    "" + value + other,
    "" + value + 1,
    "" + value + "",
    "" + (value + other) + "c",
    "" + (value ? 1 : 2) + "c"
  ];
}
console.log(
  size(3),
  size(object),
  call(() => 4),
  kept(1, 2),
  kept(object, 1),
  log
);
```

## prints {"mode":"minify"}: code

```
var log=[];var object={valueOf(){log.push("valueOf");return 2},toString(){log.push("toString");return"text"}};function size(value){return""+value+"px"}function call(read){return""+read()+"!"}function kept(value,other){return[""+value+other,""+value+1,""+value+"",""+(value+other)+"c",""+(value?1:2)+"c"]}console.log(size(3),size(object),call(()=>4),kept(1,2),kept(object,1),log);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[],object={valueOf(){return log.push("valueOf"),2},toString(){log.push("toString");return"text"}};function size(value){return value+"px"}function call(read){return read()+"!"}function kept(value,other){return[""+value+other,""+value+1,""+value,""+(value+other)+"c",""+(value?1:2)+"c"]}console.log(size(3),size(object),call(()=>4),kept(1,2),kept(object,1),log);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var log=[],object={valueOf(){return log.push("valueOf"),2},toString(){log.push("toString");return"text"}};function size(e){return e+"px"}function call(e){return e()+"!"}function kept(e,t){return[""+e+t,""+e+1,""+e,""+(e+t)+"c",""+(e?1:2)+"c"]}console.log(size(3),size(object),call(()=>4),kept(1,2),kept(object,1),log);
```

## prints {"mode":"copy"}: code

```
var log = [];
var object = {
	valueOf() {
		log.push("valueOf");
		return 2;
	},
	toString() {
		log.push("toString");
		return "text";
	}
};
function size(value) {
	return "" + value + "px";
}
function call(read) {
	return "" + read() + "!";
}
function kept(value, other) {
	return [
		"" + value + other,
		"" + value + 1,
		"" + value + "",
		"" + (value + other) + "c",
		"" + (value ? 1 : 2) + "c"
	];
}
console.log(
	size(3),
	size(object),
	call(() => 4),
	kept(1, 2),
	kept(object, 1),
	log
);

```
