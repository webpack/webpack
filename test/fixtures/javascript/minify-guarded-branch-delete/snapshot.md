## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,19] ,[19,20] name[21,24] ,[24,25] name[26,29] )[29,30] {[31,32] if[34,36] ([37,38] name[38,41] )[41,42] {[43,44] for[47,50] ([51,52] const[52,57] name[58,62] name[63,65] name[66,71] )[71,72] name[73,80] .[80,81] name[81,84] ([84,85] name[85,89] )[89,90] ;[90,91] }[93,94] else[95,99] if[100,102] ([103,104] name[104,109] [[109,110] name[110,113] ][113,114] )[114,115] {[116,117] name[120,127] .[127,128] name[128,131] ([131,132] name[132,137] [[137,138] name[138,141] ][141,142] )[142,143] ;[143,144] delete[147,153] name[154,159] [[159,160] name[160,163] ][163,164] ;[164,165] }[167,168] return[170,176] name[177,182] ;[182,183] }[184,185] name[186,193] .[193,194] name[194,197] ([197,198] name[198,202] ([202,203] [[203,204] num[204,205] ,[205,206] num[207,208] ][208,209] ,[209,210] num[211,212] ,[212,213] false[214,219] )[219,220] .[220,221] name[221,225] ([225,226] )[226,227] )[227,228] ;[228,229] name[230,237] .[237,238] name[238,241] ([241,242] name[242,246] ([246,247] [[247,248] num[248,249] ,[249,250] num[251,252] ][252,253] ,[253,254] num[255,256] ,[256,257] true[258,262] )[262,263] .[263,264] name[264,268] ([268,269] )[269,270] )[270,271] ;[271,272] end=273
```

## parses: tree

```
Program[0,273] sourceType="module"
  body[0]: FunctionDeclaration[0,185]
    id: Identifier[9,13] name="take"
    params[0]: Identifier[14,19] name="items"
    params[1]: Identifier[21,24] name="key"
    params[2]: Identifier[26,29] name="all"
    body: BlockStatement[31,185]
      body[0]: IfStatement[34,168]
        test: Identifier[38,41] name="all"
        consequent: BlockStatement[43,94]
          body: ForOfStatement[47,91]
            left: VariableDeclaration[52,62] kind="const"
              declarations: VariableDeclarator[58,62]
                id: Identifier[58,62] name="item"
            right: Identifier[66,71] name="items"
            body: ExpressionStatement[73,91]
              expression: CallExpression[73,90]
                callee: MemberExpression[73,84]
                  object: Identifier[73,80] name="console"
                  property: Identifier[81,84] name="log"
                arguments: Identifier[85,89] name="item"
        alternate: IfStatement[100,168]
          test: MemberExpression[104,114] computed
            object: Identifier[104,109] name="items"
            property: Identifier[110,113] name="key"
          consequent: BlockStatement[116,168]
            body[0]: ExpressionStatement[120,144]
              expression: CallExpression[120,143]
                callee: MemberExpression[120,131]
                  object: Identifier[120,127] name="console"
                  property: Identifier[128,131] name="log"
                arguments: MemberExpression[132,142] computed
                  object: Identifier[132,137] name="items"
                  property: Identifier[138,141] name="key"
            body[1]: ExpressionStatement[147,165]
              expression: UnaryExpression[147,164] prefix operator="delete"
                argument: MemberExpression[154,164] computed
                  object: Identifier[154,159] name="items"
                  property: Identifier[160,163] name="key"
      body[1]: ReturnStatement[170,183]
        argument: Identifier[177,182] name="items"
  body[1]: ExpressionStatement[186,229]
    expression: CallExpression[186,228]
      callee: MemberExpression[186,197]
        object: Identifier[186,193] name="console"
        property: Identifier[194,197] name="log"
      arguments: CallExpression[198,227]
        callee: MemberExpression[198,225]
          object: CallExpression[198,220]
            callee: Identifier[198,202] name="take"
            arguments[0]: ArrayExpression[203,209]
              elements[0]: Literal[204,205] value=1 raw="1"
              elements[1]: Literal[207,208] value=2 raw="2"
            arguments[1]: Literal[211,212] value=1 raw="1"
            arguments[2]: Literal[214,219] value=false raw="false"
          property: Identifier[221,225] name="join"
  body[2]: ExpressionStatement[230,272]
    expression: CallExpression[230,271]
      callee: MemberExpression[230,241]
        object: Identifier[230,237] name="console"
        property: Identifier[238,241] name="log"
      arguments: CallExpression[242,270]
        callee: MemberExpression[242,268]
          object: CallExpression[242,263]
            callee: Identifier[242,246] name="take"
            arguments[0]: ArrayExpression[247,253]
              elements[0]: Literal[248,249] value=3 raw="3"
              elements[1]: Literal[251,252] value=4 raw="4"
            arguments[1]: Literal[255,256] value=0 raw="0"
            arguments[2]: Literal[258,262] value=true raw="true"
          property: Identifier[264,268] name="join"
```

## prints {"mode":"beautify"}: code

```
function take(items, key, all) {
  if (all) {
    for (const item of items) console.log(item);
  } else if (items[key]) {
    console.log(items[key]);
    delete items[key];
  }
  return items;
}
console.log(take([1, 2], 1, false).join());
console.log(take([3, 4], 0, true).join());
```

## prints {"mode":"minify"}: code

```
function take(items,key,all){if(all){for(const item of items)console.log(item)}else if(items[key]){console.log(items[key]);delete items[key]}return items}console.log(take([1,2],1,false).join());console.log(take([3,4],0,true).join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function take(items,key,all){if(all)for(let item of items)console.log(item);else items[key]&&(console.log(items[key]),delete items[key]);return items}console.log(take([1,2],1,!1).join()),console.log(take([3,4],0,!0).join());
```

## prints {"mode":"copy"}: code

```
function take(items, key, all) {
	if (all) {
		for (const item of items) console.log(item);
	} else if (items[key]) {
		console.log(items[key]);
		delete items[key];
	}
	return items;
}
console.log(take([1, 2], 1, false).join());
console.log(take([3, 4], 0, true).join());

```
