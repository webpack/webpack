## tokenizes: tokens

```
function[0,8] name[9,17] ([17,18] name[18,23] ,[23,24] name[25,29] )[29,30] {[31,32] return[34,40] name[41,45] ==/!=/===/!==[46,49] num[50,51] &&[52,54] typeof[55,61] name[62,67] ==/!=/===/!==[68,71] string[72,80|73,79]="object" &&[81,83] name[84,89] ==/!=/===/!==[90,93] null[94,98] ;[98,99] }[100,101] function[102,110] name[111,118] ([118,119] name[119,124] ,[124,125] name[126,130] )[130,131] {[132,133] return[135,141] name[142,146] ==/!=/===/!==[147,150] num[151,152] ||[153,155] typeof[156,162] name[163,168] ==/!=/===/!==[169,172] string[173,181|174,180]="object" ||[182,184] name[185,190] ==/!=/===/!==[191,194] null[195,199] ;[199,200] }[201,202] function[203,211] name[212,217] ([217,218] name[218,223] ,[223,224] name[225,229] )[229,230] {[231,232] return[234,240] ([241,242] name[242,246] ||[247,249] typeof[250,256] name[257,262] ==/!=/===/!==[263,266] string[267,275|268,274]="object" )[275,276] &&[277,279] name[280,285] ==/!=/===/!==[286,289] null[290,294] ;[294,295] }[296,297] var[298,301] name[302,308] =[309,310] [[311,312] null[312,316] ,[316,317] {[318,319] }[319,320] ,[320,321] num[322,323] ,[323,324] string[325,328|326,327]="s" ,[328,329] name[330,339] ][339,340] ;[340,341] var[342,345] name[346,349] =[350,351] [[352,353] ][353,354] ;[354,355] for[356,359] ([360,361] var[361,364] name[365,366] =[367,368] num[369,370] ;[370,371] name[372,373] </>/<=/>=[374,375] name[376,382] .[382,383] name[383,389] ;[389,390] name[391,392] ++/--[392,394] )[394,395] {[396,397] name[399,402] .[402,403] name[403,407] ([407,408] name[408,416] ([416,417] name[417,423] [[423,424] name[424,425] ][425,426] ,[426,427] num[428,429] )[429,430] ,[430,431] name[432,439] ([439,440] name[440,446] [[446,447] name[447,448] ][448,449] ,[449,450] num[451,452] )[452,453] ,[453,454] name[455,460] ([460,461] name[461,467] [[467,468] name[468,469] ][469,470] ,[470,471] num[472,473] )[473,474] )[474,475] ;[475,476] if[478,480] ([481,482] name[482,483] </>/<=/>=[484,485] num[486,487] &&[488,490] typeof[491,497] name[498,504] [[504,505] name[505,506] ][506,507] ==/!=/===/!==[508,511] string[512,520|513,519]="object" &&[521,523] name[524,530] [[530,531] name[531,532] ][532,533] ==/!=/===/!==[534,537] null[538,542] )[542,543] name[544,547] .[547,548] name[548,552] ([552,553] string[553,561|554,560]="record" )[561,562] ;[562,563] }[564,565] name[566,573] .[573,574] name[574,577] ([577,578] name[578,581] .[581,582] name[582,586] ([586,587] )[587,588] )[588,589] ;[589,590] end=591
```

## parses: tree

```
Program[0,591] sourceType="module"
  body[0]: FunctionDeclaration[0,101]
    id: Identifier[9,17] name="isRecord"
    params[0]: Identifier[18,23] name="value"
    params[1]: Identifier[25,29] name="kind"
    body: BlockStatement[31,101]
      body: ReturnStatement[34,99]
        argument: LogicalExpression[41,98] operator="&&"
          left: LogicalExpression[41,80] operator="&&"
            left: BinaryExpression[41,51] operator="!=="
              left: Identifier[41,45] name="kind"
              right: Literal[50,51] value=1 raw="1"
            right: BinaryExpression[55,80] operator="==="
              left: UnaryExpression[55,67] prefix operator="typeof"
                argument: Identifier[62,67] name="value"
              right: Literal[72,80] value="object" raw="\"object\""
          right: BinaryExpression[84,98] operator="!=="
            left: Identifier[84,89] name="value"
            right: Literal[94,98] raw="null"
  body[1]: FunctionDeclaration[102,202]
    id: Identifier[111,118] name="isOther"
    params[0]: Identifier[119,124] name="value"
    params[1]: Identifier[126,130] name="kind"
    body: BlockStatement[132,202]
      body: ReturnStatement[135,200]
        argument: LogicalExpression[142,199] operator="||"
          left: LogicalExpression[142,181] operator="||"
            left: BinaryExpression[142,152] operator="==="
              left: Identifier[142,146] name="kind"
              right: Literal[151,152] value=1 raw="1"
            right: BinaryExpression[156,181] operator="!=="
              left: UnaryExpression[156,168] prefix operator="typeof"
                argument: Identifier[163,168] name="value"
              right: Literal[173,181] value="object" raw="\"object\""
          right: BinaryExpression[185,199] operator="==="
            left: Identifier[185,190] name="value"
            right: Literal[195,199] raw="null"
  body[2]: FunctionDeclaration[203,297]
    id: Identifier[212,217] name="mixed"
    params[0]: Identifier[218,223] name="value"
    params[1]: Identifier[225,229] name="kind"
    body: BlockStatement[231,297]
      body: ReturnStatement[234,295]
        argument: LogicalExpression[241,294] operator="&&"
          left: LogicalExpression[242,275] operator="||"
            left: Identifier[242,246] name="kind"
            right: BinaryExpression[250,275] operator="==="
              left: UnaryExpression[250,262] prefix operator="typeof"
                argument: Identifier[257,262] name="value"
              right: Literal[267,275] value="object" raw="\"object\""
          right: BinaryExpression[280,294] operator="!=="
            left: Identifier[280,285] name="value"
            right: Literal[290,294] raw="null"
  body[3]: VariableDeclaration[298,341] kind="var"
    declarations: VariableDeclarator[302,340]
      id: Identifier[302,308] name="values"
      init: ArrayExpression[311,340]
        elements[0]: Literal[312,316] raw="null"
        elements[1]: ObjectExpression[318,320]
        elements[2]: Literal[322,323] value=0 raw="0"
        elements[3]: Literal[325,328] value="s" raw="\"s\""
        elements[4]: Identifier[330,339] name="undefined"
  body[4]: VariableDeclaration[342,355] kind="var"
    declarations: VariableDeclarator[346,354]
      id: Identifier[346,349] name="log"
      init: ArrayExpression[352,354]
  body[5]: ForStatement[356,565]
    init: VariableDeclaration[361,370] kind="var"
      declarations: VariableDeclarator[365,370]
        id: Identifier[365,366] name="i"
        init: Literal[369,370] value=0 raw="0"
    test: BinaryExpression[372,389] operator="<"
      left: Identifier[372,373] name="i"
      right: MemberExpression[376,389]
        object: Identifier[376,382] name="values"
        property: Identifier[383,389] name="length"
    update: UpdateExpression[391,394] operator="++"
      argument: Identifier[391,392] name="i"
    body: BlockStatement[396,565]
      body[0]: ExpressionStatement[399,476]
        expression: CallExpression[399,475]
          callee: MemberExpression[399,407]
            object: Identifier[399,402] name="log"
            property: Identifier[403,407] name="push"
          arguments[0]: CallExpression[408,430]
            callee: Identifier[408,416] name="isRecord"
            arguments[0]: MemberExpression[417,426] computed
              object: Identifier[417,423] name="values"
              property: Identifier[424,425] name="i"
            arguments[1]: Literal[428,429] value=0 raw="0"
          arguments[1]: CallExpression[432,453]
            callee: Identifier[432,439] name="isOther"
            arguments[0]: MemberExpression[440,449] computed
              object: Identifier[440,446] name="values"
              property: Identifier[447,448] name="i"
            arguments[1]: Literal[451,452] value=0 raw="0"
          arguments[2]: CallExpression[455,474]
            callee: Identifier[455,460] name="mixed"
            arguments[0]: MemberExpression[461,470] computed
              object: Identifier[461,467] name="values"
              property: Identifier[468,469] name="i"
            arguments[1]: Literal[472,473] value=1 raw="1"
      body[1]: IfStatement[478,563]
        test: LogicalExpression[482,542] operator="&&"
          left: LogicalExpression[482,520] operator="&&"
            left: BinaryExpression[482,487] operator=">"
              left: Identifier[482,483] name="i"
              right: Literal[486,487] value=0 raw="0"
            right: BinaryExpression[491,520] operator="==="
              left: UnaryExpression[491,507] prefix operator="typeof"
                argument: MemberExpression[498,507] computed
                  object: Identifier[498,504] name="values"
                  property: Identifier[505,506] name="i"
              right: Literal[512,520] value="object" raw="\"object\""
          right: BinaryExpression[524,542] operator="!=="
            left: MemberExpression[524,533] computed
              object: Identifier[524,530] name="values"
              property: Identifier[531,532] name="i"
            right: Literal[538,542] raw="null"
        consequent: ExpressionStatement[544,563]
          expression: CallExpression[544,562]
            callee: MemberExpression[544,552]
              object: Identifier[544,547] name="log"
              property: Identifier[548,552] name="push"
            arguments: Literal[553,561] value="record" raw="\"record\""
  body[6]: ExpressionStatement[566,590]
    expression: CallExpression[566,589]
      callee: MemberExpression[566,577]
        object: Identifier[566,573] name="console"
        property: Identifier[574,577] name="log"
      arguments: CallExpression[578,588]
        callee: MemberExpression[578,586]
          object: Identifier[578,581] name="log"
          property: Identifier[582,586] name="join"
```

## prints {"mode":"beautify"}: code

```
function isRecord(value, kind) {
  return kind !== 1 && typeof value === "object" && value !== null;
}
function isOther(value, kind) {
  return kind === 1 || typeof value !== "object" || value === null;
}
function mixed(value, kind) {
  return (kind || typeof value === "object") && value !== null;
}
var values = [null, {}, 0, "s", undefined];
var log = [];
for (var i = 0; i < values.length; i++) {
  log.push(isRecord(values[i], 0), isOther(values[i], 0), mixed(values[i], 1));
  if (i > 0 && typeof values[i] === "object" && values[i] !== null) log.push(
    "record"
  );
}
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
function isRecord(value,kind){return kind!==1&&typeof value==="object"&&value!==null}function isOther(value,kind){return kind===1||typeof value!=="object"||value===null}function mixed(value,kind){return(kind||typeof value==="object")&&value!==null}var values=[null,{},0,"s",undefined];var log=[];for(var i=0;i<values.length;i++){log.push(isRecord(values[i],0),isOther(values[i],0),mixed(values[i],1));if(i>0&&typeof values[i]==="object"&&values[i]!==null)log.push("record")}console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function isRecord(value,kind){return kind!==1&&"object"==typeof value&&!!value}function isOther(value,kind){return kind===1||"object"!=typeof value||!value}function mixed(value,kind){return(kind||"object"==typeof value)&&value!==null}for(var values=[null,{},0,"s",void 0],log=[],i=0;i<values.length;i++)log.push(isRecord(values[i],0),isOther(values[i],0),mixed(values[i],1)),i>0&&"object"==typeof values[i]&&values[i]!==null&&log.push("record");console.log(log.join());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
function isRecord(value,kind){return kind!==1&&`object`==typeof value&&!!value}function isOther(value,kind){return kind===1||`object`!=typeof value||!value}function mixed(value,kind){return(kind||`object`==typeof value)&&value!==null}for(var values=[null,{},0,`s`,void 0],log=[],i=0;i<values.length;i++)log.push(isRecord(values[i],0),isOther(values[i],0),mixed(values[i],1)),i>0&&`object`==typeof values[i]&&values[i]!==null&&log.push(`record`);console.log(log.join());
```

## prints {"mode":"copy"}: code

```
function isRecord(value, kind) {
	return kind !== 1 && typeof value === "object" && value !== null;
}
function isOther(value, kind) {
	return kind === 1 || typeof value !== "object" || value === null;
}
function mixed(value, kind) {
	return (kind || typeof value === "object") && value !== null;
}
var values = [null, {}, 0, "s", undefined];
var log = [];
for (var i = 0; i < values.length; i++) {
	log.push(isRecord(values[i], 0), isOther(values[i], 0), mixed(values[i], 1));
	if (i > 0 && typeof values[i] === "object" && values[i] !== null) log.push("record");
}
console.log(log.join());

```
