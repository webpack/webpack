## tokenizes: tokens

```
function[0,8] name[9,18] ([18,19] name[19,24] )[24,25] {[26,27] name[29,32] name[33,38] =[39,40] name[41,46] ;[46,47] if[49,51] ([52,53] true[53,57] )[57,58] name[59,64] ++/--[64,66] ;[66,67] return[69,75] name[76,81] ;[81,82] }[83,84] function[85,93] name[94,97] ([97,98] name[98,103] )[103,104] {[105,106] name[108,111] name[112,117] =[118,119] name[120,125] ;[125,126] if[128,130] ([131,132] num[132,133] )[133,134] {[135,136] name[139,146] .[146,147] name[147,150] ([150,151] name[151,156] )[156,157] ;[157,158] name[161,166] _=[167,169] num[170,171] ;[171,172] }[174,175] return[177,183] name[184,189] ;[189,190] }[191,192] function[193,201] name[202,206] ([206,207] name[207,212] )[212,213] {[214,215] name[217,220] name[221,226] =[227,228] name[229,234] ;[234,235] if[237,239] ([240,241] num[241,242] )[242,243] name[244,249] ++/--[249,251] ;[251,252] return[254,260] name[261,266] ;[266,267] }[268,269] name[270,277] .[277,278] name[278,281] ([281,282] name[282,291] ([291,292] num[292,293] )[293,294] ,[294,295] name[296,299] ([299,300] num[300,301] )[301,302] ,[302,303] name[304,308] ([308,309] num[309,310] )[310,311] )[311,312] ;[312,313] end=314
```

## parses: tree

```
Program[0,314] sourceType="module"
  body[0]: FunctionDeclaration[0,84]
    id: Identifier[9,18] name="increment"
    params: Identifier[19,24] name="value"
    body: BlockStatement[26,84]
      body[0]: VariableDeclaration[29,47] kind="let"
        declarations: VariableDeclarator[33,46]
          id: Identifier[33,38] name="count"
          init: Identifier[41,46] name="value"
      body[1]: IfStatement[49,67]
        test: Literal[53,57] value=true raw="true"
        consequent: ExpressionStatement[59,67]
          expression: UpdateExpression[59,66] operator="++"
            argument: Identifier[59,64] name="count"
      body[2]: ReturnStatement[69,82]
        argument: Identifier[76,81] name="count"
  body[1]: FunctionDeclaration[85,192]
    id: Identifier[94,97] name="add"
    params: Identifier[98,103] name="value"
    body: BlockStatement[105,192]
      body[0]: VariableDeclaration[108,126] kind="let"
        declarations: VariableDeclarator[112,125]
          id: Identifier[112,117] name="total"
          init: Identifier[120,125] name="value"
      body[1]: IfStatement[128,175]
        test: Literal[132,133] value=1 raw="1"
        consequent: BlockStatement[135,175]
          body[0]: ExpressionStatement[139,158]
            expression: CallExpression[139,157]
              callee: MemberExpression[139,150]
                object: Identifier[139,146] name="console"
                property: Identifier[147,150] name="log"
              arguments: Identifier[151,156] name="total"
          body[1]: ExpressionStatement[161,172]
            expression: AssignmentExpression[161,171] operator="+="
              left: Identifier[161,166] name="total"
              right: Literal[170,171] value=2 raw="2"
      body[2]: ReturnStatement[177,190]
        argument: Identifier[184,189] name="total"
  body[2]: FunctionDeclaration[193,269]
    id: Identifier[202,206] name="skip"
    params: Identifier[207,212] name="value"
    body: BlockStatement[214,269]
      body[0]: VariableDeclaration[217,235] kind="let"
        declarations: VariableDeclarator[221,234]
          id: Identifier[221,226] name="count"
          init: Identifier[229,234] name="value"
      body[1]: IfStatement[237,252]
        test: Literal[241,242] value=0 raw="0"
        consequent: ExpressionStatement[244,252]
          expression: UpdateExpression[244,251] operator="++"
            argument: Identifier[244,249] name="count"
      body[2]: ReturnStatement[254,267]
        argument: Identifier[261,266] name="count"
  body[3]: ExpressionStatement[270,313]
    expression: CallExpression[270,312]
      callee: MemberExpression[270,281]
        object: Identifier[270,277] name="console"
        property: Identifier[278,281] name="log"
      arguments[0]: CallExpression[282,294]
        callee: Identifier[282,291] name="increment"
        arguments: Literal[292,293] value=1 raw="1"
      arguments[1]: CallExpression[296,302]
        callee: Identifier[296,299] name="add"
        arguments: Literal[300,301] value=1 raw="1"
      arguments[2]: CallExpression[304,311]
        callee: Identifier[304,308] name="skip"
        arguments: Literal[309,310] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function increment(value) {
  let count = value;
  if (true) count++;
  return count;
}
function add(value) {
  let total = value;
  if (1) {
    console.log(total);
    total += 2;
  }
  return total;
}
function skip(value) {
  let count = value;
  if (0) count++;
  return count;
}
console.log(increment(1), add(1), skip(1));
```

## prints {"mode":"minify"}: code

```
function increment(value){let count=value;if(true)count++;return count}function add(value){let total=value;if(1){console.log(total);total+=2}return total}function skip(value){let count=value;if(0)count++;return count}console.log(increment(1),add(1),skip(1));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function increment(value){let count=value;return++count}function add(value){let total=value;return console.log(total),total+=2}function skip(value){return value}console.log(increment(1),add(1),skip(1));
```

## prints {"mode":"copy"}: code

```
function increment(value) {
	let count = value;
	if (true) count++;
	return count;
}
function add(value) {
	let total = value;
	if (1) {
		console.log(total);
		total += 2;
	}
	return total;
}
function skip(value) {
	let count = value;
	if (0) count++;
	return count;
}
console.log(increment(1), add(1), skip(1));

```
