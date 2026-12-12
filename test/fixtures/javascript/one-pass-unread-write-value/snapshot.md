## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] name[13,22] )[22,23] {[24,25] var[27,30] name[31,37] ;[37,38] name[40,46] =[47,48] !/~[49,50] !/~[50,51] name[51,60] .[60,61] name[61,65] ;[65,66] name[68,74] =[75,76] !/~[77,78] name[78,87] .[87,88] name[88,92] ;[92,93] name[95,101] =[102,103] name[104,113] .[113,114] name[114,118] ?[119,120] num[121,122] :[123,124] num[125,126] ;[126,127] name[129,135] =[136,137] name[138,145] .[145,146] name[146,149] ([149,150] string[150,159|151,158]="checked" )[159,160] ?[161,162] !/~[163,164] num[164,165] :[166,167] !/~[168,169] num[169,170] ;[170,171] return[173,179] name[180,189] ;[189,190] }[191,192] name[193,200] .[200,201] name[201,204] ([204,205] name[205,208] ([208,209] {[209,210] name[211,215] :[215,216] name[217,221] .[221,222] name[222,228] ([228,229] )[229,230] </>/<=/>=[231,232] num[233,234] }[235,236] )[236,237] .[237,238] name[238,242] )[242,243] ;[243,244] end=245
```

## parses: tree

```
Program[0,245] sourceType="module"
  body[0]: FunctionDeclaration[0,192]
    id: Identifier[9,12] name="run"
    params: Identifier[13,22] name="condition"
    body: BlockStatement[24,192]
      body[0]: VariableDeclaration[27,38] kind="var"
        declarations: VariableDeclarator[31,37]
          id: Identifier[31,37] name="unread"
      body[1]: ExpressionStatement[40,66]
        expression: AssignmentExpression[40,65] operator="="
          left: Identifier[40,46] name="unread"
          right: UnaryExpression[49,65] prefix operator="!"
            argument: UnaryExpression[50,65] prefix operator="!"
              argument: MemberExpression[51,65]
                object: Identifier[51,60] name="condition"
                property: Identifier[61,65] name="flag"
      body[2]: ExpressionStatement[68,93]
        expression: AssignmentExpression[68,92] operator="="
          left: Identifier[68,74] name="unread"
          right: UnaryExpression[77,92] prefix operator="!"
            argument: MemberExpression[78,92]
              object: Identifier[78,87] name="condition"
              property: Identifier[88,92] name="flag"
      body[3]: ExpressionStatement[95,127]
        expression: AssignmentExpression[95,126] operator="="
          left: Identifier[95,101] name="unread"
          right: ConditionalExpression[104,126]
            test: MemberExpression[104,118]
              object: Identifier[104,113] name="condition"
              property: Identifier[114,118] name="flag"
            consequent: Literal[121,122] value=1 raw="1"
            alternate: Literal[125,126] value=0 raw="0"
      body[4]: ExpressionStatement[129,171]
        expression: AssignmentExpression[129,170] operator="="
          left: Identifier[129,135] name="unread"
          right: ConditionalExpression[138,170]
            test: CallExpression[138,160]
              callee: MemberExpression[138,149]
                object: Identifier[138,145] name="console"
                property: Identifier[146,149] name="log"
              arguments: Literal[150,159] value="checked" raw="\"checked\""
            consequent: UnaryExpression[163,165] prefix operator="!"
              argument: Literal[164,165] value=0 raw="0"
            alternate: UnaryExpression[168,170] prefix operator="!"
              argument: Literal[169,170] value=1 raw="1"
      body[5]: ReturnStatement[173,190]
        argument: Identifier[180,189] name="condition"
  body[1]: ExpressionStatement[193,244]
    expression: CallExpression[193,243]
      callee: MemberExpression[193,204]
        object: Identifier[193,200] name="console"
        property: Identifier[201,204] name="log"
      arguments: MemberExpression[205,242]
        object: CallExpression[205,237]
          callee: Identifier[205,208] name="run"
          arguments: ObjectExpression[209,236]
            properties: Property[211,234] kind="init"
              key: Identifier[211,215] name="flag"
              value: BinaryExpression[217,234] operator="<"
                left: CallExpression[217,230]
                  callee: MemberExpression[217,228]
                    object: Identifier[217,221] name="Math"
                    property: Identifier[222,228] name="random"
                right: Literal[233,234] value=2 raw="2"
        property: Identifier[238,242] name="flag"
```

## prints {"mode":"beautify"}: code

```
function run(condition) {
  var unread;
  unread = !!condition.flag;
  unread = !condition.flag;
  unread = condition.flag ? 1 : 0;
  unread = console.log("checked") ? !0 : !1;
  return condition;
}
console.log(run({ flag: Math.random() < 2 }).flag);
```

## prints {"mode":"minify"}: code

```
function run(condition){var unread;unread=!!condition.flag;unread=!condition.flag;unread=condition.flag?1:0;unread=console.log("checked")?!0:!1;return condition}console.log(run({flag:Math.random()<2}).flag);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log(function(condition){return condition.flag,condition.flag,condition.flag,console.log("checked"),condition}({flag:Math.random()<2}).flag);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function run(condition){return condition.flag,condition.flag,condition.flag,console.log("checked"),condition}console.log(run({flag:Math.random()<2}).flag);
```

## prints {"mode":"copy"}: code

```
function run(condition) {
	var unread;
	unread = !!condition.flag;
	unread = !condition.flag;
	unread = condition.flag ? 1 : 0;
	unread = console.log("checked") ? !0 : !1;
	return condition;
}
console.log(run({ flag: Math.random() < 2 }).flag);

```
