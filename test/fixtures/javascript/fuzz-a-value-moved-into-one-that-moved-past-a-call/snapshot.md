## tokenizes: tokens

```
const[0,5] name[6,10] =[11,12] ([13,14] name[14,19] )[19,20] =>[21,23] {[24,25] name[27,34] .[34,35] name[35,38] ([38,39] string[39,46|40,45]="after" )[46,47] ;[47,48] }[49,50] ;[50,51] const[52,57] name[58,61] =[62,63] ([64,65] name[65,69] )[69,70] =>[71,73] {[74,75] var[77,80] name[81,86] =[87,88] name[89,93] ([93,94] )[94,95] ;[95,96] const[98,103] name[104,108] =[109,110] name[111,116] ||[117,119] name[120,125] ;[125,126] name[128,132] ([132,133] num[133,134] )[134,135] ;[135,136] return[138,144] name[145,149] ;[149,150] }[151,152] ;[152,153] name[154,161] .[161,162] name[162,165] ([165,166] name[168,171] ([171,172] ([172,173] )[173,174] =>[175,177] string[178,185|179,184]="value" )[185,186] ,[186,187] name[189,192] ([192,193] ([193,194] )[194,195] =>[196,198] name[199,206] .[206,207] name[207,210] ([210,211] string[211,219|212,218]="before" )[219,220] )[220,221] )[222,223] ;[223,224] end=225
```

## parses: tree

```
Program[0,225] sourceType="module"
  body[0]: VariableDeclaration[0,51] kind="const"
    declarations: VariableDeclarator[6,50]
      id: Identifier[6,10] name="last"
      init: ArrowFunctionExpression[13,50]
        params: Identifier[14,19] name="value"
        body: BlockStatement[24,50]
          body: ExpressionStatement[27,48]
            expression: CallExpression[27,47]
              callee: MemberExpression[27,38]
                object: Identifier[27,34] name="console"
                property: Identifier[35,38] name="log"
              arguments: Literal[39,46] value="after" raw="\"after\""
  body[1]: VariableDeclaration[52,153] kind="const"
    declarations: VariableDeclarator[58,152]
      id: Identifier[58,61] name="run"
      init: ArrowFunctionExpression[64,152]
        params: Identifier[65,69] name="call"
        body: BlockStatement[74,152]
          body[0]: VariableDeclaration[77,96] kind="var"
            declarations: VariableDeclarator[81,95]
              id: Identifier[81,86] name="value"
              init: CallExpression[89,95]
                callee: Identifier[89,93] name="call"
          body[1]: VariableDeclaration[98,126] kind="const"
            declarations: VariableDeclarator[104,125]
              id: Identifier[104,108] name="kept"
              init: LogicalExpression[111,125] operator="||"
                left: Identifier[111,116] name="value"
                right: Identifier[120,125] name="value"
          body[2]: ExpressionStatement[128,136]
            expression: CallExpression[128,135]
              callee: Identifier[128,132] name="last"
              arguments: Literal[133,134] value=1 raw="1"
          body[3]: ReturnStatement[138,150]
            argument: Identifier[145,149] name="kept"
  body[2]: ExpressionStatement[154,224]
    expression: CallExpression[154,223]
      callee: MemberExpression[154,165]
        object: Identifier[154,161] name="console"
        property: Identifier[162,165] name="log"
      arguments[0]: CallExpression[168,186]
        callee: Identifier[168,171] name="run"
        arguments: ArrowFunctionExpression[172,185] expression
          body: Literal[178,185] value="value" raw="\"value\""
      arguments[1]: CallExpression[189,221]
        callee: Identifier[189,192] name="run"
        arguments: ArrowFunctionExpression[193,220] expression
          body: CallExpression[199,220]
            callee: MemberExpression[199,210]
              object: Identifier[199,206] name="console"
              property: Identifier[207,210] name="log"
            arguments: Literal[211,219] value="before" raw="\"before\""
```

## prints {"mode":"beautify"}: code

```
const last = (value) => {
  console.log("after");
};
const run = (call) => {
  var value = call();
  const kept = value || value;
  last(1);
  return kept;
};
console.log(run(() => "value"), run(() => console.log("before")));
```

## prints {"mode":"minify"}: code

```
const last=value=>{console.log("after")};const run=call=>{var value=call();const kept=value||value;last(1);return kept};console.log(run(()=>"value"),run(()=>console.log("before")));
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true}: code

```
let l=l=>{var e=l();return console.log("after"),e};console.log(l(()=>"value"),l(()=>console.log("before")));
```

## prints {"mode":"copy"}: code

```
const last = (value) => {
	console.log("after");
};
const run = (call) => {
	var value = call();
	const kept = value || value;
	last(1);
	return kept;
};
console.log(
	run(() => "value"),
	run(() => console.log("before"))
);

```
