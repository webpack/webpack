## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,18] )[18,19] {[20,21] if[23,25] ([26,27] name[27,31] )[31,32] var[33,36] name[37,41] =[42,43] false[44,49] ;[49,50] return[52,58] name[59,63] ?[64,65] string[66,71|67,70]="bad" :[72,73] string[74,78|75,77]="ok" ;[78,79] }[80,81] function[82,90] name[91,96] ([96,97] name[97,101] )[101,102] {[103,104] if[106,108] ([109,110] name[110,114] )[114,115] var[116,119] name[120,124] =[125,126] false[127,132] ;[132,133] name[135,139] =[140,141] name[142,146] ;[146,147] return[149,155] name[156,160] ?[161,162] string[163,168|164,167]="set" :[169,170] string[171,178|172,177]="unset" ;[178,179] }[180,181] name[182,189] .[189,190] name[190,193] ([193,194] name[194,198] ([198,199] true[199,203] )[203,204] ,[204,205] name[206,210] ([210,211] false[211,216] )[216,217] ,[217,218] name[219,224] ([224,225] false[225,230] )[230,231] )[231,232] ;[232,233] end=234
```

## parses: tree

```
Program[0,234] sourceType="module"
  body[0]: FunctionDeclaration[0,81]
    id: Identifier[9,13] name="pick"
    params: Identifier[14,18] name="flag"
    body: BlockStatement[20,81]
      body[0]: IfStatement[23,50]
        test: Identifier[27,31] name="flag"
        consequent: VariableDeclaration[33,50] kind="var"
          declarations: VariableDeclarator[37,49]
            id: Identifier[37,41] name="seen"
            init: Literal[44,49] value=false raw="false"
      body[1]: ReturnStatement[52,79]
        argument: ConditionalExpression[59,78]
          test: Identifier[59,63] name="seen"
          consequent: Literal[66,71] value="bad" raw="\"bad\""
          alternate: Literal[74,78] value="ok" raw="\"ok\""
  body[1]: FunctionDeclaration[82,181]
    id: Identifier[91,96] name="count"
    params: Identifier[97,101] name="flag"
    body: BlockStatement[103,181]
      body[0]: IfStatement[106,133]
        test: Identifier[110,114] name="flag"
        consequent: VariableDeclaration[116,133] kind="var"
          declarations: VariableDeclarator[120,132]
            id: Identifier[120,124] name="seen"
            init: Literal[127,132] value=false raw="false"
      body[1]: ExpressionStatement[135,147]
        expression: AssignmentExpression[135,146] operator="="
          left: Identifier[135,139] name="seen"
          right: Identifier[142,146] name="flag"
      body[2]: ReturnStatement[149,179]
        argument: ConditionalExpression[156,178]
          test: Identifier[156,160] name="seen"
          consequent: Literal[163,168] value="set" raw="\"set\""
          alternate: Literal[171,178] value="unset" raw="\"unset\""
  body[2]: ExpressionStatement[182,233]
    expression: CallExpression[182,232]
      callee: MemberExpression[182,193]
        object: Identifier[182,189] name="console"
        property: Identifier[190,193] name="log"
      arguments[0]: CallExpression[194,204]
        callee: Identifier[194,198] name="pick"
        arguments: Literal[199,203] value=true raw="true"
      arguments[1]: CallExpression[206,217]
        callee: Identifier[206,210] name="pick"
        arguments: Literal[211,216] value=false raw="false"
      arguments[2]: CallExpression[219,231]
        callee: Identifier[219,224] name="count"
        arguments: Literal[225,230] value=false raw="false"
```

## prints {"mode":"beautify"}: code

```
function pick(flag) {
  if (flag) var seen = false;
  return seen ? "bad" : "ok";
}
function count(flag) {
  if (flag) var seen = false;
  seen = flag;
  return seen ? "set" : "unset";
}
console.log(pick(true), pick(false), count(false));
```

## prints {"mode":"minify"}: code

```
function pick(flag){if(flag)var seen=false;return seen?"bad":"ok"}function count(flag){if(flag)var seen=false;seen=flag;return seen?"set":"unset"}console.log(pick(true),pick(false),count(false));
```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"mangle":false}: code

```
function pick(flag){return`ok`}function count(flag){return flag?`set`:`unset`}console.log(pick(!0),pick(!1),count(!1));
```

## prints {"mode":"copy"}: code

```
function pick(flag) {
	if (flag) var seen = false;
	return seen ? "bad" : "ok";
}
function count(flag) {
	if (flag) var seen = false;
	seen = flag;
	return seen ? "set" : "unset";
}
console.log(pick(true), pick(false), count(false));

```
