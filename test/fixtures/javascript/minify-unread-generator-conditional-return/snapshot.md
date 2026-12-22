## tokenizes: tokens

```
function[0,8] *[8,9] name[10,16] ([16,17] name[17,21] )[21,22] {[23,24] return[26,32] name[33,37] ?[38,39] void[40,44] ([45,46] name[46,51] string[52,58|53,57]="left" )[58,59] :[60,61] void[62,66] ([67,68] name[68,73] string[74,81|75,80]="right" )[81,82] ;[82,83] }[84,85] for[87,90] ([91,92] var[92,95] name[96,100] name[101,103] [[104,105] false[105,110] ,[110,111] true[112,116] ][116,117] )[117,118] {[119,120] var[122,125] name[126,134] =[135,136] name[137,143] ([143,144] name[144,148] )[148,149] ;[149,150] name[152,159] .[159,160] name[160,163] ([163,164] name[164,168] .[168,169] name[169,178] ([178,179] name[179,187] .[187,188] name[188,192] ([192,193] )[193,194] )[194,195] )[195,196] ;[196,197] name[199,206] .[206,207] name[207,210] ([210,211] name[211,215] .[215,216] name[216,225] ([225,226] name[226,234] .[234,235] name[235,239] ([239,240] string[240,248|241,247]="resume" )[248,249] )[249,250] )[250,251] ;[251,252] }[253,254] end=255
```

## parses: tree

```
Program[0,255] sourceType="module"
  body[0]: FunctionDeclaration[0,85] generator
    id: Identifier[10,16] name="values"
    params: Identifier[17,21] name="flag"
    body: BlockStatement[23,85]
      body: ReturnStatement[26,83]
        argument: ConditionalExpression[33,82]
          test: Identifier[33,37] name="flag"
          consequent: UnaryExpression[40,59] prefix operator="void"
            argument: YieldExpression[46,58]
              argument: Literal[52,58] value="left" raw="\"left\""
          alternate: UnaryExpression[62,82] prefix operator="void"
            argument: YieldExpression[68,81]
              argument: Literal[74,81] value="right" raw="\"right\""
  body[1]: ForOfStatement[87,254]
    left: VariableDeclaration[92,100] kind="var"
      declarations: VariableDeclarator[96,100]
        id: Identifier[96,100] name="flag"
    right: ArrayExpression[104,117]
      elements[0]: Literal[105,110] value=false raw="false"
      elements[1]: Literal[112,116] value=true raw="true"
    body: BlockStatement[119,254]
      body[0]: VariableDeclaration[122,150] kind="var"
        declarations: VariableDeclarator[126,149]
          id: Identifier[126,134] name="iterator"
          init: CallExpression[137,149]
            callee: Identifier[137,143] name="values"
            arguments: Identifier[144,148] name="flag"
      body[1]: ExpressionStatement[152,197]
        expression: CallExpression[152,196]
          callee: MemberExpression[152,163]
            object: Identifier[152,159] name="console"
            property: Identifier[160,163] name="log"
          arguments: CallExpression[164,195]
            callee: MemberExpression[164,178]
              object: Identifier[164,168] name="JSON"
              property: Identifier[169,178] name="stringify"
            arguments: CallExpression[179,194]
              callee: MemberExpression[179,192]
                object: Identifier[179,187] name="iterator"
                property: Identifier[188,192] name="next"
      body[2]: ExpressionStatement[199,252]
        expression: CallExpression[199,251]
          callee: MemberExpression[199,210]
            object: Identifier[199,206] name="console"
            property: Identifier[207,210] name="log"
          arguments: CallExpression[211,250]
            callee: MemberExpression[211,225]
              object: Identifier[211,215] name="JSON"
              property: Identifier[216,225] name="stringify"
            arguments: CallExpression[226,249]
              callee: MemberExpression[226,239]
                object: Identifier[226,234] name="iterator"
                property: Identifier[235,239] name="next"
              arguments: Literal[240,248] value="resume" raw="\"resume\""
```

## prints {"mode":"beautify"}: code

```
function* values(flag) {
  return flag ? void (yield "left") : void (yield "right");
}

for (var flag of [false, true]) {
  var iterator = values(flag);
  console.log(JSON.stringify(iterator.next()));
  console.log(JSON.stringify(iterator.next("resume")));
}
```

## prints {"mode":"minify"}: code

```
function*values(flag){return flag?void(yield"left"):void(yield"right")}for(var flag of[false,true]){var iterator=values(flag);console.log(JSON.stringify(iterator.next()));console.log(JSON.stringify(iterator.next("resume")))}
```

## prints {"compress":{"defaults":false,"conditionals":true,"side_effects":true,"if_return":true},"mangle":false,"ecma":2020,"mode":"minify"}: code

```
function*values(flag){return flag?void(yield`left`):void(yield`right`)}for(var flag of[!1,!0]){var iterator=values(flag);console.log(JSON.stringify(iterator.next()));console.log(JSON.stringify(iterator.next(`resume`)))}
```

## prints {"mode":"copy"}: code

```
function* values(flag) {
	return flag ? void (yield "left") : void (yield "right");
}

for (var flag of [false, true]) {
	var iterator = values(flag);
	console.log(JSON.stringify(iterator.next()));
	console.log(JSON.stringify(iterator.next("resume")));
}

```

## prints {"mode":"minify","compress":{"defaults":false,"conditionals":true,"side_effects":true,"if_return":true},"mangle":false,"ecma":2020,"format":{"comments":false}}: code

```
function*values(flag){return flag?void(yield`left`):void(yield`right`)}for(var flag of[!1,!0]){var iterator=values(flag);console.log(JSON.stringify(iterator.next()));console.log(JSON.stringify(iterator.next(`resume`)))}
```

## prints {"mode":"minify","compress":{"defaults":false,"conditionals":true,"side_effects":true,"if_return":true},"mangle":false,"ecma":2020,"format":{"comments":false,"ecma":2020}}: code

```
function*values(flag){return flag?void(yield`left`):void(yield`right`)}for(var flag of[!1,!0]){var iterator=values(flag);console.log(JSON.stringify(iterator.next()));console.log(JSON.stringify(iterator.next(`resume`)))}
```
