## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] name[15,16] )[16,17] {[18,19] return[21,27] ([28,29] name[29,30] ||[31,33] string[34,36|35,35]="" )[36,37] .[37,38] name[38,42] ([42,43] )[43,44] ;[44,45] }[46,47] function[48,56] name[57,68] ([68,69] name[69,70] )[70,71] {[72,73] return[75,81] ([82,83] name[83,84] ||[85,87] string[88,90|89,89]="" )[90,91] .[91,92] name[92,96] ([96,97] )[97,98] ;[98,99] }[100,101] function[102,110] name[111,115] ([115,116] name[116,120] )[120,121] {[122,123] const[125,130] name[131,134] =[135,136] name[137,141] ([141,142] )[142,143] ;[143,144] return[146,152] name[153,158] ([158,159] name[159,162] .[162,163] name[163,170] ([170,171] regexp[171,175|172,173|174,175]=/x/g ,[175,176] string[177,180|178,179]="y" )[180,181] )[181,182] ;[182,183] }[184,185] function[186,194] name[195,205] ([205,206] name[206,210] )[210,211] {[212,213] const[215,220] name[221,224] =[225,226] name[227,231] ([231,232] )[232,233] ;[233,234] const[236,241] name[242,245] =[246,247] name[248,251] .[251,252] name[252,257] ;[257,258] return[260,266] name[267,278] ([278,279] name[279,282] .[282,283] name[283,290] ([290,291] regexp[291,295|292,293|294,295]=/x/g ,[295,296] string[297,300|298,299]="y" )[300,301] )[301,302] ;[302,303] }[304,305] name[306,316] .[316,317] name[317,321] =[322,323] name[324,328] ;[328,329] name[330,340] .[340,341] name[341,351] =[352,353] name[354,364] ;[364,365] name[366,373] .[373,374] name[374,377] ([377,378] name[380,390] .[390,391] name[391,395] ([395,396] function[396,404] ([405,406] )[406,407] {[408,409] return[412,418] string[419,426|420,425]=" axb " ;[426,427] }[429,430] )[430,431] ,[431,432] name[434,444] .[444,445] name[445,455] ([455,456] function[456,464] ([465,466] )[466,467] {[468,469] return[472,478] {[479,480] name[481,486] :[486,487] string[488,494|489,493]=" xx " }[495,496] ;[496,497] }[499,500] )[500,501] )[502,503] ;[503,504] end=505
```

## parses: tree

```
Program[0,505] sourceType="module"
  body[0]: FunctionDeclaration[0,47]
    id: Identifier[9,14] name="clean"
    params: Identifier[15,16] name="s"
    body: BlockStatement[18,47]
      body: ReturnStatement[21,45]
        argument: CallExpression[28,44]
          callee: MemberExpression[28,42]
            object: LogicalExpression[29,36] operator="||"
              left: Identifier[29,30] name="s"
              right: Literal[34,36] raw="\"\""
            property: Identifier[38,42] name="trim"
  body[1]: FunctionDeclaration[48,101]
    id: Identifier[57,68] name="cleanNested"
    params: Identifier[69,70] name="s"
    body: BlockStatement[72,101]
      body: ReturnStatement[75,99]
        argument: CallExpression[82,98]
          callee: MemberExpression[82,96]
            object: LogicalExpression[83,90] operator="||"
              left: Identifier[83,84] name="s"
              right: Literal[88,90] raw="\"\""
            property: Identifier[92,96] name="trim"
  body[2]: FunctionDeclaration[102,185]
    id: Identifier[111,115] name="read"
    params: Identifier[116,120] name="text"
    body: BlockStatement[122,185]
      body[0]: VariableDeclaration[125,144] kind="const"
        declarations: VariableDeclarator[131,143]
          id: Identifier[131,134] name="raw"
          init: CallExpression[137,143]
            callee: Identifier[137,141] name="text"
      body[1]: ReturnStatement[146,183]
        argument: CallExpression[153,182]
          callee: Identifier[153,158] name="clean"
          arguments: CallExpression[159,181]
            callee: MemberExpression[159,170]
              object: Identifier[159,162] name="raw"
              property: Identifier[163,170] name="replace"
            arguments[0]: Literal[171,175] raw="/x/g"
            arguments[1]: Literal[177,180] value="y" raw="\"y\""
  body[3]: FunctionDeclaration[186,305]
    id: Identifier[195,205] name="readNested"
    params: Identifier[206,210] name="text"
    body: BlockStatement[212,305]
      body[0]: VariableDeclaration[215,234] kind="const"
        declarations: VariableDeclarator[221,233]
          id: Identifier[221,224] name="box"
          init: CallExpression[227,233]
            callee: Identifier[227,231] name="text"
      body[1]: VariableDeclaration[236,258] kind="const"
        declarations: VariableDeclarator[242,257]
          id: Identifier[242,245] name="raw"
          init: MemberExpression[248,257]
            object: Identifier[248,251] name="box"
            property: Identifier[252,257] name="value"
      body[2]: ReturnStatement[260,303]
        argument: CallExpression[267,302]
          callee: Identifier[267,278] name="cleanNested"
          arguments: CallExpression[279,301]
            callee: MemberExpression[279,290]
              object: Identifier[279,282] name="raw"
              property: Identifier[283,290] name="replace"
            arguments[0]: Literal[291,295] raw="/x/g"
            arguments[1]: Literal[297,300] value="y" raw="\"y\""
  body[4]: ExpressionStatement[306,329]
    expression: AssignmentExpression[306,328] operator="="
      left: MemberExpression[306,321]
        object: Identifier[306,316] name="globalThis"
        property: Identifier[317,321] name="read"
      right: Identifier[324,328] name="read"
  body[5]: ExpressionStatement[330,365]
    expression: AssignmentExpression[330,364] operator="="
      left: MemberExpression[330,351]
        object: Identifier[330,340] name="globalThis"
        property: Identifier[341,351] name="readNested"
      right: Identifier[354,364] name="readNested"
  body[6]: ExpressionStatement[366,504]
    expression: CallExpression[366,503]
      callee: MemberExpression[366,377]
        object: Identifier[366,373] name="console"
        property: Identifier[374,377] name="log"
      arguments[0]: CallExpression[380,431]
        callee: MemberExpression[380,395]
          object: Identifier[380,390] name="globalThis"
          property: Identifier[391,395] name="read"
        arguments: FunctionExpression[396,430]
          body: BlockStatement[408,430]
            body: ReturnStatement[412,427]
              argument: Literal[419,426] value=" axb " raw="\" axb \""
      arguments[1]: CallExpression[434,501]
        callee: MemberExpression[434,455]
          object: Identifier[434,444] name="globalThis"
          property: Identifier[445,455] name="readNested"
        arguments: FunctionExpression[456,500]
          body: BlockStatement[468,500]
            body: ReturnStatement[472,497]
              argument: ObjectExpression[479,496]
                properties: Property[481,494] kind="init"
                  key: Identifier[481,486] name="value"
                  value: Literal[488,494] value=" xx " raw="\" xx \""
```

## prints {"mode":"beautify"}: code

```
function clean(s) {
  return (s || "").trim();
}
function cleanNested(s) {
  return (s || "").trim();
}
function read(text) {
  const raw = text();
  return clean(raw.replace(/x/g, "y"));
}
function readNested(text) {
  const box = text();
  const raw = box.value;
  return cleanNested(raw.replace(/x/g, "y"));
}
globalThis.read = read;
globalThis.readNested = readNested;
console.log(
  globalThis.read(function () {
    return " axb ";
  }),
  globalThis.readNested(function () {
    return { value: " xx " };
  })
);
```

## prints {"mode":"minify"}: code

```
function clean(s){return(s||"").trim()}function cleanNested(s){return(s||"").trim()}function read(text){const raw=text();return clean(raw.replace(/x/g,"y"))}function readNested(text){const box=text();const raw=box.value;return cleanNested(raw.replace(/x/g,"y"))}globalThis.read=read;globalThis.readNested=readNested;console.log(globalThis.read(function(){return" axb "}),globalThis.readNested(function(){return{value:" xx "}}));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function read(text){return(text().replace(/x/g,"y")||"").trim()}function readNested(text){return(text().value.replace(/x/g,"y")||"").trim()}globalThis.read=read,globalThis.readNested=readNested,console.log(globalThis.read(function(){return" axb "}),globalThis.readNested(function(){return{value:" xx "}}));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{}}: code

```
function read(e){return(e().replace(/x/g,"y")||"").trim()}function readNested(e){return(e().value.replace(/x/g,"y")||"").trim()}globalThis.read=read,globalThis.readNested=readNested,console.log(globalThis.read(function(){return" axb "}),globalThis.readNested(function(){return{value:" xx "}}));
```

## prints {"mode":"copy"}: code

```
function clean(s) {
	return (s || "").trim();
}
function cleanNested(s) {
	return (s || "").trim();
}
function read(text) {
	const raw = text();
	return clean(raw.replace(/x/g, "y"));
}
function readNested(text) {
	const box = text();
	const raw = box.value;
	return cleanNested(raw.replace(/x/g, "y"));
}
globalThis.read = read;
globalThis.readNested = readNested;
console.log(
	globalThis.read(function () {
		return " axb ";
	}),
	globalThis.readNested(function () {
		return { value: " xx " };
	})
);

```
