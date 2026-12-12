## tokenizes: tokens

```
export[0,6] function[7,15] name[16,21] ([21,22] name[22,26] )[26,27] {[28,29] if[31,33] ([34,35] typeof[35,41] name[42,46] ==/!=/===/!==[47,50] string[51,61|52,60]="function" )[61,62] {[63,64] }[66,67] else[68,72] if[73,75] ([76,77] typeof[77,83] name[84,88] ==/!=/===/!==[89,92] string[93,101|94,100]="object" ||[102,104] name[105,109] .[109,110] name[110,114] ==/!=/===/!==[115,118] num[119,120] )[120,121] {[122,123] return[126,132] ;[132,133] }[135,136] name[138,145] .[145,146] name[146,149] ([149,150] name[150,154] )[154,155] ;[155,156] }[157,158] export[159,165] function[166,174] name[175,180] ([180,181] name[181,186] )[186,187] {[188,189] if[191,193] ([194,195] name[195,200] ==/!=/===/!==[201,203] name[204,213] )[213,214] {[215,216] }[218,219] else[220,224] name[225,232] .[232,233] name[233,236] ([236,237] name[237,242] )[242,243] ;[243,244] return[246,252] !/~[253,254] ([254,255] typeof[255,261] name[262,267] ==/!=/===/!==[268,271] string[272,280|273,279]="string" )[280,281] ;[281,282] }[283,284] function[285,293] name[294,300] ([300,301] )[301,302] {[303,304] }[304,305] const[306,311] name[312,317] =[318,319] name[320,326] ;[326,327] name[328,335] .[335,336] name[336,339] ([339,340] typeof[340,346] name[347,352] )[352,353] ;[353,354] name[355,360] ([360,361] num[361,362] )[362,363] ;[363,364] name[365,370] ([370,371] {[371,372] name[373,377] :[377,378] num[379,380] }[381,382] )[382,383] ;[383,384] name[385,392] .[392,393] name[393,396] ([396,397] name[397,402] ([402,403] null[403,407] )[407,408] ,[408,409] name[410,415] ([415,416] string[416,419|417,418]="x" )[419,420] )[420,421] ;[421,422] end=423
```

## parses: tree

```
Program[0,423] sourceType="module"
  body[0]: ExportNamedDeclaration[0,158]
    declaration: FunctionDeclaration[7,158]
      id: Identifier[16,21] name="check"
      params: Identifier[22,26] name="type"
      body: BlockStatement[28,158]
        body[0]: IfStatement[31,136]
          test: BinaryExpression[35,61] operator="==="
            left: UnaryExpression[35,46] prefix operator="typeof"
              argument: Identifier[42,46] name="type"
            right: Literal[51,61] value="function" raw="\"function\""
          consequent: BlockStatement[63,67]
          alternate: IfStatement[73,136]
            test: LogicalExpression[77,120] operator="||"
              left: BinaryExpression[77,101] operator="!=="
                left: UnaryExpression[77,88] prefix operator="typeof"
                  argument: Identifier[84,88] name="type"
                right: Literal[93,101] value="object" raw="\"object\""
              right: BinaryExpression[105,120] operator="!=="
                left: MemberExpression[105,114]
                  object: Identifier[105,109] name="type"
                  property: Identifier[110,114] name="kind"
                right: Literal[119,120] value=1 raw="1"
            consequent: BlockStatement[122,136]
              body: ReturnStatement[126,133]
        body[1]: ExpressionStatement[138,156]
          expression: CallExpression[138,155]
            callee: MemberExpression[138,149]
              object: Identifier[138,145] name="console"
              property: Identifier[146,149] name="log"
            arguments: Identifier[150,154] name="type"
  body[1]: ExportNamedDeclaration[159,284]
    declaration: FunctionDeclaration[166,284]
      id: Identifier[175,180] name="loose"
      params: Identifier[181,186] name="value"
      body: BlockStatement[188,284]
        body[0]: IfStatement[191,244]
          test: BinaryExpression[195,213] operator="=="
            left: Identifier[195,200] name="value"
            right: Identifier[204,213] name="undefined"
          consequent: BlockStatement[215,219]
          alternate: ExpressionStatement[225,244]
            expression: CallExpression[225,243]
              callee: MemberExpression[225,236]
                object: Identifier[225,232] name="console"
                property: Identifier[233,236] name="log"
              arguments: Identifier[237,242] name="value"
        body[1]: ReturnStatement[246,282]
          argument: UnaryExpression[253,281] prefix operator="!"
            argument: BinaryExpression[255,280] operator="==="
              left: UnaryExpression[255,267] prefix operator="typeof"
                argument: Identifier[262,267] name="value"
              right: Literal[272,280] value="string" raw="\"string\""
  body[2]: FunctionDeclaration[285,305]
    id: Identifier[294,300] name="helper"
    body: BlockStatement[303,305]
  body[3]: VariableDeclaration[306,327] kind="const"
    declarations: VariableDeclarator[312,326]
      id: Identifier[312,317] name="alias"
      init: Identifier[320,326] name="helper"
  body[4]: ExpressionStatement[328,354]
    expression: CallExpression[328,353]
      callee: MemberExpression[328,339]
        object: Identifier[328,335] name="console"
        property: Identifier[336,339] name="log"
      arguments: UnaryExpression[340,352] prefix operator="typeof"
        argument: Identifier[347,352] name="alias"
  body[5]: ExpressionStatement[355,364]
    expression: CallExpression[355,363]
      callee: Identifier[355,360] name="check"
      arguments: Literal[361,362] value=1 raw="1"
  body[6]: ExpressionStatement[365,384]
    expression: CallExpression[365,383]
      callee: Identifier[365,370] name="check"
      arguments: ObjectExpression[371,382]
        properties: Property[373,380] kind="init"
          key: Identifier[373,377] name="kind"
          value: Literal[379,380] value=1 raw="1"
  body[7]: ExpressionStatement[385,422]
    expression: CallExpression[385,421]
      callee: MemberExpression[385,396]
        object: Identifier[385,392] name="console"
        property: Identifier[393,396] name="log"
      arguments[0]: CallExpression[397,408]
        callee: Identifier[397,402] name="loose"
        arguments: Literal[403,407] raw="null"
      arguments[1]: CallExpression[410,420]
        callee: Identifier[410,415] name="loose"
        arguments: Literal[416,419] value="x" raw="\"x\""
```

## prints {"mode":"beautify"}: code

```
export function check(type) {
  if (typeof type === "function") {} else if (
    typeof type !== "object" || type.kind !== 1
  ) {
    return;
  }
  console.log(type);
}
export function loose(value) {
  if (value == undefined) {} else console.log(value);
  return !(typeof value === "string");
}
function helper() {}
const alias = helper;
console.log(typeof alias);
check(1);
check({ kind: 1 });
console.log(loose(null), loose("x"));
```

## prints {"mode":"minify"}: code

```
export function check(type){if(typeof type==="function"){}else if(typeof type!=="object"||type.kind!==1){return}console.log(type)}export function loose(value){if(value==undefined){}else console.log(value);return!(typeof value==="string")}function helper(){}const alias=helper;console.log(typeof alias);check(1);check({kind:1});console.log(loose(null),loose("x"));
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":true}: code

```
export function check(type){if("function"!=typeof type)if("object"!=typeof type||type.kind!==1)return;console.log(type)}export function loose(value){if(value!=null)console.log(value);return"string"!=typeof value}console.log("function"),check(1),check({kind:1}),console.log(loose(null),loose("x"));
```

## prints {"mode":"copy"}: code

```
export function check(type) {
	if (typeof type === "function") {
	} else if (typeof type !== "object" || type.kind !== 1) {
		return;
	}
	console.log(type);
}
export function loose(value) {
	if (value == undefined) {
	} else console.log(value);
	return !(typeof value === "string");
}
function helper() {}
const alias = helper;
console.log(typeof alias);
check(1);
check({ kind: 1 });
console.log(loose(null), loose("x"));

```
