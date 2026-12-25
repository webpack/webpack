## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,15] )[15,16] {[16,17] if[17,19] ([19,20] !/~[20,21] name[21,25] )[25,26] return[26,32] this[33,37] ;[37,38] name[38,45] .[45,46] name[46,49] ([49,50] string[50,57|51,56]="first" )[57,58] ;[58,59] name[59,66] .[66,67] name[67,70] ([70,71] string[71,79|72,78]="second" )[79,80] ;[80,81] return[81,87] this[88,92] }[92,93] name[93,100] .[100,101] name[101,105] =[105,106] name[106,107] ;[107,108] var[108,111] name[112,120] =[120,121] {[121,122] }[122,123] ;[123,124] name[124,131] .[131,132] name[132,135] ([135,136] name[136,137] .[137,138] name[138,142] ([142,143] name[143,151] ,[151,152] false[152,157] )[157,158] ==/!=/===/!==[158,161] name[161,169] ,[169,170] name[170,171] .[171,172] name[172,176] ([176,177] name[177,185] ,[185,186] true[186,190] )[190,191] ==/!=/===/!==[191,194] name[194,202] )[202,203] end=204
```

## parses: tree

```
Program[0,204] sourceType="module"
  body[0]: FunctionDeclaration[0,93]
    id: Identifier[9,10] name="f"
    params: Identifier[11,15] name="flag"
    body: BlockStatement[16,93]
      body[0]: IfStatement[17,38]
        test: UnaryExpression[20,25] prefix operator="!"
          argument: Identifier[21,25] name="flag"
        consequent: ReturnStatement[26,38]
          argument: ThisExpression[33,37]
      body[1]: ExpressionStatement[38,59]
        expression: CallExpression[38,58]
          callee: MemberExpression[38,49]
            object: Identifier[38,45] name="console"
            property: Identifier[46,49] name="log"
          arguments: Literal[50,57] value="first" raw="'first'"
      body[2]: ExpressionStatement[59,81]
        expression: CallExpression[59,80]
          callee: MemberExpression[59,70]
            object: Identifier[59,66] name="console"
            property: Identifier[67,70] name="log"
          arguments: Literal[71,79] value="second" raw="'second'"
      body[3]: ReturnStatement[81,92]
        argument: ThisExpression[88,92]
  body[1]: ExpressionStatement[93,108]
    expression: AssignmentExpression[93,107] operator="="
      left: MemberExpression[93,105]
        object: Identifier[93,100] name="console"
        property: Identifier[101,105] name="keep"
      right: Identifier[106,107] name="f"
  body[2]: VariableDeclaration[108,124] kind="var"
    declarations: VariableDeclarator[112,123]
      id: Identifier[112,120] name="receiver"
      init: ObjectExpression[121,123]
  body[3]: ExpressionStatement[124,203]
    expression: CallExpression[124,203]
      callee: MemberExpression[124,135]
        object: Identifier[124,131] name="console"
        property: Identifier[132,135] name="log"
      arguments[0]: BinaryExpression[136,169] operator="==="
        left: CallExpression[136,158]
          callee: MemberExpression[136,142]
            object: Identifier[136,137] name="f"
            property: Identifier[138,142] name="call"
          arguments[0]: Identifier[143,151] name="receiver"
          arguments[1]: Literal[152,157] value=false raw="false"
        right: Identifier[161,169] name="receiver"
      arguments[1]: BinaryExpression[170,202] operator="==="
        left: CallExpression[170,191]
          callee: MemberExpression[170,176]
            object: Identifier[170,171] name="f"
            property: Identifier[172,176] name="call"
          arguments[0]: Identifier[177,185] name="receiver"
          arguments[1]: Literal[186,190] value=true raw="true"
        right: Identifier[194,202] name="receiver"
```

## prints {"mode":"beautify"}: code

```
function f(flag) {
  if (!flag) return this;
  console.log("first");
  console.log("second");
  return this;
}
console.keep = f;
var receiver = {};
console.log(
  f.call(receiver, false) === receiver,
  f.call(receiver, true) === receiver
);
```

## prints {"mode":"minify"}: code

```
function f(flag){if(!flag)return this;console.log("first");console.log("second");return this}console.keep=f;var receiver={};console.log(f.call(receiver,false)===receiver,f.call(receiver,true)===receiver);
```

## prints {"compress":true,"mangle":false,"ecma":2020,"mode":"minify"}: code

```
function f(flag){return flag&&(console.log(`first`),console.log(`second`)),this}console.keep=f;var receiver={};console.log(f.call(receiver,!1)===receiver,f.call(receiver,!0)===receiver);
```

## prints {"mode":"minify","compress":true,"mangle":false,"ecma":2020,"map":true}: code

```
function f(flag){return flag&&(console.log(`first`),console.log(`second`)),this}console.keep=f;var receiver={};console.log(f.call(receiver,!1)===receiver,f.call(receiver,!0)===receiver);
```

## prints {"mode":"minify","compress":true,"mangle":false,"ecma":2020,"map":true}: map

```
1:0 function  <- 1:0
1:9 f( <- 1:9 f
1:11 flag){ <- 1:11 flag
1:17 return  <- 1:17
1:24 flag&& <- 1:21 flag
1:30 ( <- 1:81
1:31 console.log( <- 1:38 console
1:43 `first`), <- 1:50
1:52 console.log( <- 1:59 console
1:64 `second`)), <- 1:71
1:75 this} <- 1:33
1:80 console.keep= <- 1:93 console
1:93 f; <- 1:106 f
1:95 var  <- 1:108
1:99 receiver= <- 1:112 receiver
1:108 {}; <- 1:121
1:111 console.log( <- 1:124 console
1:123 f.call( <- 1:136 f
1:130 receiver, <- 1:143 receiver
1:139 !1)=== <- 1:152
1:145 receiver, <- 1:161 receiver
1:154 f.call( <- 1:170 f
1:161 receiver, <- 1:177 receiver
1:170 !0)=== <- 1:186
1:176 receiver); <- 1:194 receiver
```

## prints {"mode":"copy"}: code

```
function f(flag){if(!flag)return this;console.log('first');console.log('second');return this}console.keep=f;var receiver={};console.log(f.call(receiver,false)===receiver,f.call(receiver,true)===receiver)

```
