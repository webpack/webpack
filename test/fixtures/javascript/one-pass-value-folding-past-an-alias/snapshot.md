## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,27] ([27,28] name[28,31] )[31,32] {[33,34] name[36,39] .[39,40] name[40,44] ([44,45] name[45,48] )[48,49] ;[49,50] return[52,58] name[59,62] ;[62,63] }[64,65] function[66,74] name[75,84] ([84,85] name[85,90] )[90,91] {[92,93] name[95,98] name[99,103] =[104,105] name[106,110] ([110,111] name[111,116] [[116,117] num[117,118] ][118,119] )[119,120] ,[120,121] name[124,129] =[130,131] name[132,137] ;[137,138] return[140,146] {[147,148] name[149,153] :[153,154] name[155,159] ,[159,160] name[161,166] :[166,167] name[168,173] }[174,175] ;[175,176] }[177,178] function[179,187] name[188,195] ([195,196] name[196,201] )[201,202] {[203,204] name[206,209] name[210,214] =[215,216] name[217,221] ([221,222] name[222,227] [[227,228] num[228,229] ][229,230] )[230,231] ,[231,232] name[235,240] =[241,242] name[243,248] ;[248,249] return[251,257] [[258,259] name[259,264] ,[264,265] name[266,270] ][270,271] ;[271,272] }[273,274] var[275,278] name[279,285] =[286,287] num[288,289] ;[289,290] function[291,299] name[300,307] ([307,308] )[308,309] {[310,311] name[313,319] =[320,321] num[322,323] ;[323,324] }[325,326] function[327,335] name[336,342] ([342,343] )[343,344] {[345,346] name[348,351] name[352,358] =[359,360] name[361,368] ([368,369] )[369,370] ,[370,371] name[374,378] =[379,380] name[381,387] ;[387,388] return[390,396] [[397,398] name[398,402] ,[402,403] name[404,410] ][410,411] ;[411,412] }[413,414] name[415,422] .[422,423] name[423,426] ([426,427] name[427,436] ([436,437] [[437,438] string[438,441|439,440]="a" ][441,442] )[442,443] ,[443,444] name[445,452] ([452,453] [[453,454] string[454,457|455,456]="b" ,[457,458] string[459,462|460,461]="c" ][462,463] )[463,464] ,[464,465] name[466,472] ([472,473] )[473,474] ,[474,475] name[476,479] )[479,480] ;[480,481] end=482
```

## parses: tree

```
Program[0,482] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,65]
    id: Identifier[23,27] name="make"
    params: Identifier[28,31] name="tag"
    body: BlockStatement[33,65]
      body[0]: ExpressionStatement[36,50]
        expression: CallExpression[36,49]
          callee: MemberExpression[36,44]
            object: Identifier[36,39] name="log"
            property: Identifier[40,44] name="push"
          arguments: Identifier[45,48] name="tag"
      body[1]: ReturnStatement[52,63]
        argument: Identifier[59,62] name="tag"
  body[2]: FunctionDeclaration[66,178]
    id: Identifier[75,84] name="signature"
    params: Identifier[85,90] name="bytes"
    body: BlockStatement[92,178]
      body[0]: VariableDeclaration[95,138] kind="let"
        declarations[0]: VariableDeclarator[99,120]
          id: Identifier[99,103] name="head"
          init: CallExpression[106,120]
            callee: Identifier[106,110] name="make"
            arguments: MemberExpression[111,119] computed
              object: Identifier[111,116] name="bytes"
              property: Literal[117,118] value=0 raw="0"
        declarations[1]: VariableDeclarator[124,137]
          id: Identifier[124,129] name="whole"
          init: Identifier[132,137] name="bytes"
      body[1]: ReturnStatement[140,176]
        argument: ObjectExpression[147,175]
          properties[0]: Property[149,159] kind="init"
            key: Identifier[149,153] name="head"
            value: Identifier[155,159] name="head"
          properties[1]: Property[161,173] kind="init"
            key: Identifier[161,166] name="whole"
            value: Identifier[168,173] name="whole"
  body[3]: FunctionDeclaration[179,274]
    id: Identifier[188,195] name="swapped"
    params: Identifier[196,201] name="bytes"
    body: BlockStatement[203,274]
      body[0]: VariableDeclaration[206,249] kind="let"
        declarations[0]: VariableDeclarator[210,231]
          id: Identifier[210,214] name="head"
          init: CallExpression[217,231]
            callee: Identifier[217,221] name="make"
            arguments: MemberExpression[222,230] computed
              object: Identifier[222,227] name="bytes"
              property: Literal[228,229] value=1 raw="1"
        declarations[1]: VariableDeclarator[235,248]
          id: Identifier[235,240] name="whole"
          init: Identifier[243,248] name="bytes"
      body[1]: ReturnStatement[251,272]
        argument: ArrayExpression[258,271]
          elements[0]: Identifier[259,264] name="whole"
          elements[1]: Identifier[266,270] name="head"
  body[4]: VariableDeclaration[275,290] kind="var"
    declarations: VariableDeclarator[279,289]
      id: Identifier[279,285] name="shared"
      init: Literal[288,289] value=1 raw="1"
  body[5]: FunctionDeclaration[291,326]
    id: Identifier[300,307] name="changes"
    body: BlockStatement[310,326]
      body: ExpressionStatement[313,324]
        expression: AssignmentExpression[313,323] operator="="
          left: Identifier[313,319] name="shared"
          right: Literal[322,323] value=2 raw="2"
  body[6]: FunctionDeclaration[327,414]
    id: Identifier[336,342] name="global"
    body: BlockStatement[345,414]
      body[0]: VariableDeclaration[348,388] kind="let"
        declarations[0]: VariableDeclarator[352,370]
          id: Identifier[352,358] name="result"
          init: CallExpression[361,370]
            callee: Identifier[361,368] name="changes"
        declarations[1]: VariableDeclarator[374,387]
          id: Identifier[374,378] name="read"
          init: Identifier[381,387] name="shared"
      body[1]: ReturnStatement[390,412]
        argument: ArrayExpression[397,411]
          elements[0]: Identifier[398,402] name="read"
          elements[1]: Identifier[404,410] name="result"
  body[7]: ExpressionStatement[415,481]
    expression: CallExpression[415,480]
      callee: MemberExpression[415,426]
        object: Identifier[415,422] name="console"
        property: Identifier[423,426] name="log"
      arguments[0]: CallExpression[427,443]
        callee: Identifier[427,436] name="signature"
        arguments: ArrayExpression[437,442]
          elements: Literal[438,441] value="a" raw="\"a\""
      arguments[1]: CallExpression[445,464]
        callee: Identifier[445,452] name="swapped"
        arguments: ArrayExpression[453,463]
          elements[0]: Literal[454,457] value="b" raw="\"b\""
          elements[1]: Literal[459,462] value="c" raw="\"c\""
      arguments[2]: CallExpression[466,474]
        callee: Identifier[466,472] name="global"
      arguments[3]: Identifier[476,479] name="log"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function make(tag) {
  log.push(tag);
  return tag;
}
function signature(bytes) {
  let head = make(bytes[0]), whole = bytes;
  return { head: head, whole: whole };
}
function swapped(bytes) {
  let head = make(bytes[1]), whole = bytes;
  return [whole, head];
}
var shared = 1;
function changes() {
  shared = 2;
}
function global() {
  let result = changes(), read = shared;
  return [read, result];
}
console.log(signature(["a"]), swapped(["b", "c"]), global(), log);
```

## prints {"mode":"minify"}: code

```
var log=[];function make(tag){log.push(tag);return tag}function signature(bytes){let head=make(bytes[0]),whole=bytes;return{head:head,whole:whole}}function swapped(bytes){let head=make(bytes[1]),whole=bytes;return[whole,head]}var shared=1;function changes(){shared=2}function global(){let result=changes(),read=shared;return[read,result]}console.log(signature(["a"]),swapped(["b","c"]),global(),log);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function make(tag){return log.push(tag),tag}function signature(bytes){return{head:make(bytes[0]),whole:bytes}}function swapped(bytes){return[bytes,make(bytes[1])]}var shared=1;function changes(){shared=2}function global(){let result=changes();return[shared,result]}console.log(signature(["a"]),swapped(["b","c"]),global(),log);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var log=[];function make(e){return log.push(e),e}function signature(e){return{head:make(e[0]),whole:e}}function swapped(e){return[e,make(e[1])]}var shared=1;function changes(){shared=2}function global(){let e=changes();return[shared,e]}console.log(signature(["a"]),swapped(["b","c"]),global(),log);
```

## prints {"mode":"copy"}: code

```
var log = [];
function make(tag) {
	log.push(tag);
	return tag;
}
function signature(bytes) {
	let head = make(bytes[0]),
		whole = bytes;
	return { head: head, whole: whole };
}
function swapped(bytes) {
	let head = make(bytes[1]),
		whole = bytes;
	return [whole, head];
}
var shared = 1;
function changes() {
	shared = 2;
}
function global() {
	let result = changes(),
		read = shared;
	return [read, result];
}
console.log(signature(["a"]), swapped(["b", "c"]), global(), log);

```
