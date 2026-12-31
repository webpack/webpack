## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,19] ,[19,20] name[21,28] )[28,29] {[30,31] name[33,36] name[37,42] =[43,44] num[45,46] ;[46,47] while[49,54] ([55,56] name[56,61] </>/<=/>=[62,63] num[64,65] )[65,66] {[67,68] if[71,73] ([74,75] !/~[75,76] name[76,83] ||[84,86] name[87,92] ==/!=/===/!==[93,96] name[97,102] )[102,103] break[104,109] ;[109,110] name[113,120] .[120,121] name[121,124] ([124,125] name[125,130] ++/--[130,132] )[132,133] ;[133,134] }[136,137] return[139,145] name[146,151] ;[151,152] }[153,154] name[155,162] .[162,163] name[163,166] ([166,167] name[167,171] ([171,172] num[172,173] ,[173,174] true[175,179] )[179,180] ,[180,181] name[182,186] ([186,187] num[187,188] ,[188,189] false[190,195] )[195,196] )[196,197] ;[197,198] end=199
```

## parses: tree

```
Program[0,199] sourceType="module"
  body[0]: FunctionDeclaration[0,154]
    id: Identifier[9,13] name="stop"
    params[0]: Identifier[14,19] name="limit"
    params[1]: Identifier[21,28] name="enabled"
    body: BlockStatement[30,154]
      body[0]: VariableDeclaration[33,47] kind="let"
        declarations: VariableDeclarator[37,46]
          id: Identifier[37,42] name="count"
          init: Literal[45,46] value=0 raw="0"
      body[1]: WhileStatement[49,137]
        test: BinaryExpression[56,65] operator="<"
          left: Identifier[56,61] name="count"
          right: Literal[64,65] value=4 raw="4"
        body: BlockStatement[67,137]
          body[0]: IfStatement[71,110]
            test: LogicalExpression[75,102] operator="||"
              left: UnaryExpression[75,83] prefix operator="!"
                argument: Identifier[76,83] name="enabled"
              right: BinaryExpression[87,102] operator="==="
                left: Identifier[87,92] name="count"
                right: Identifier[97,102] name="limit"
            consequent: BreakStatement[104,110]
          body[1]: ExpressionStatement[113,134]
            expression: CallExpression[113,133]
              callee: MemberExpression[113,124]
                object: Identifier[113,120] name="console"
                property: Identifier[121,124] name="log"
              arguments: UpdateExpression[125,132] operator="++"
                argument: Identifier[125,130] name="count"
      body[2]: ReturnStatement[139,152]
        argument: Identifier[146,151] name="count"
  body[1]: ExpressionStatement[155,198]
    expression: CallExpression[155,197]
      callee: MemberExpression[155,166]
        object: Identifier[155,162] name="console"
        property: Identifier[163,166] name="log"
      arguments[0]: CallExpression[167,180]
        callee: Identifier[167,171] name="stop"
        arguments[0]: Literal[172,173] value=2 raw="2"
        arguments[1]: Literal[175,179] value=true raw="true"
      arguments[1]: CallExpression[182,196]
        callee: Identifier[182,186] name="stop"
        arguments[0]: Literal[187,188] value=3 raw="3"
        arguments[1]: Literal[190,195] value=false raw="false"
```

## prints {"mode":"beautify"}: code

```
function stop(limit, enabled) {
  let count = 0;
  while (count < 4) {
    if (!enabled || count === limit) break;
    console.log(count++);
  }
  return count;
}
console.log(stop(2, true), stop(3, false));
```

## prints {"mode":"minify"}: code

```
function stop(limit,enabled){let count=0;while(count<4){if(!enabled||count===limit)break;console.log(count++)}return count}console.log(stop(2,true),stop(3,false));
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true}: code

```
function o(o,t){let e=0;for(;e<4&&t&&e!==o;)console.log(e++);return e}console.log(o(2,!0),o(3,!1));
```

## prints {"mode":"copy"}: code

```
function stop(limit, enabled) {
	let count = 0;
	while (count < 4) {
		if (!enabled || count === limit) break;
		console.log(count++);
	}
	return count;
}
console.log(stop(2, true), stop(3, false));

```
