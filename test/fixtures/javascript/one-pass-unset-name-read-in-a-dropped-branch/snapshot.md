## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,21] )[21,22] {[23,24] var[26,29] name[30,34] ;[34,35] return[37,43] ([44,45] )[45,46] =>[47,49] ([50,51] name[51,55] ?[56,57] name[58,62] ([62,63] name[63,68] )[68,69] :[70,71] name[72,77] )[77,78] ;[78,79] }[80,81] function[82,90] name[91,96] ([96,97] name[97,102] )[102,103] {[104,105] name[107,110] name[111,115] ;[115,116] return[118,124] name[125,129] ?[130,131] name[132,136] ([136,137] name[137,142] )[142,143] :[144,145] name[146,151] +/-[152,153] num[154,155] ;[155,156] }[157,158] function[159,167] name[168,172] ([172,173] name[173,178] )[178,179] {[180,181] var[183,186] name[187,191] ;[191,192] return[194,200] name[201,205] ?[206,207] num[208,209] :[210,211] name[212,218] ([218,219] name[219,223] )[223,224] +/-[225,226] name[227,232] ;[232,233] }[234,235] name[236,243] .[243,244] name[244,247] ([247,248] name[248,254] ([254,255] num[255,256] )[256,257] ([257,258] )[258,259] ,[259,260] name[261,266] ([266,267] num[267,268] )[268,269] ,[269,270] name[271,275] ([275,276] num[276,277] )[277,278] )[278,279] ;[279,280] end=281
```

## parses: tree

```
Program[0,281] sourceType="module"
  body[0]: FunctionDeclaration[0,81]
    id: Identifier[9,15] name="scoped"
    params: Identifier[16,21] name="value"
    body: BlockStatement[23,81]
      body[0]: VariableDeclaration[26,35] kind="var"
        declarations: VariableDeclarator[30,34]
          id: Identifier[30,34] name="hook"
      body[1]: ReturnStatement[37,79]
        argument: ArrowFunctionExpression[44,78] expression
          body: ConditionalExpression[51,77]
            test: Identifier[51,55] name="hook"
            consequent: CallExpression[58,69]
              callee: Identifier[58,62] name="hook"
              arguments: Identifier[63,68] name="value"
            alternate: Identifier[72,77] name="value"
  body[1]: FunctionDeclaration[82,158]
    id: Identifier[91,96] name="block"
    params: Identifier[97,102] name="value"
    body: BlockStatement[104,158]
      body[0]: VariableDeclaration[107,116] kind="let"
        declarations: VariableDeclarator[111,115]
          id: Identifier[111,115] name="hook"
      body[1]: ReturnStatement[118,156]
        argument: ConditionalExpression[125,155]
          test: Identifier[125,129] name="hook"
          consequent: CallExpression[132,143]
            callee: Identifier[132,136] name="hook"
            arguments: Identifier[137,142] name="value"
          alternate: BinaryExpression[146,155] operator="+"
            left: Identifier[146,151] name="value"
            right: Literal[154,155] value=1 raw="1"
  body[2]: FunctionDeclaration[159,235]
    id: Identifier[168,172] name="kept"
    params: Identifier[173,178] name="value"
    body: BlockStatement[180,235]
      body[0]: VariableDeclaration[183,192] kind="var"
        declarations: VariableDeclarator[187,191]
          id: Identifier[187,191] name="hook"
      body[1]: ReturnStatement[194,233]
        argument: ConditionalExpression[201,232]
          test: Identifier[201,205] name="hook"
          consequent: Literal[208,209] value=2 raw="2"
          alternate: BinaryExpression[212,232] operator="+"
            left: CallExpression[212,224]
              callee: Identifier[212,218] name="String"
              arguments: Identifier[219,223] name="hook"
            right: Identifier[227,232] name="value"
  body[3]: ExpressionStatement[236,280]
    expression: CallExpression[236,279]
      callee: MemberExpression[236,247]
        object: Identifier[236,243] name="console"
        property: Identifier[244,247] name="log"
      arguments[0]: CallExpression[248,259]
        callee: CallExpression[248,257]
          callee: Identifier[248,254] name="scoped"
          arguments: Literal[255,256] value=3 raw="3"
      arguments[1]: CallExpression[261,269]
        callee: Identifier[261,266] name="block"
        arguments: Literal[267,268] value=4 raw="4"
      arguments[2]: CallExpression[271,278]
        callee: Identifier[271,275] name="kept"
        arguments: Literal[276,277] value=5 raw="5"
```

## prints {"mode":"beautify"}: code

```
function scoped(value) {
  var hook;
  return () => hook ? hook(value) : value;
}
function block(value) {
  let hook;
  return hook ? hook(value) : value + 1;
}
function kept(value) {
  var hook;
  return hook ? 2 : String(hook) + value;
}
console.log(scoped(3)(), block(4), kept(5));
```

## prints {"mode":"minify"}: code

```
function scoped(value){var hook;return()=>hook?hook(value):value}function block(value){let hook;return hook?hook(value):value+1}function kept(value){var hook;return hook?2:String(hook)+value}console.log(scoped(3)(),block(4),kept(5));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function scoped(value){return()=>value}function block(value){return value+1}function kept(value){return"undefined"+value}console.log(scoped(3)(),block(4),kept(5));
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function scoped(o){return()=>o}function block(o){return o+1}function kept(o){return"undefined"+o}console.log(scoped(3)(),block(4),kept(5));
```

## prints {"mode":"copy"}: code

```
function scoped(value) {
	var hook;
	return () => (hook ? hook(value) : value);
}
function block(value) {
	let hook;
	return hook ? hook(value) : value + 1;
}
function kept(value) {
	var hook;
	return hook ? 2 : String(hook) + value;
}
console.log(scoped(3)(), block(4), kept(5));

```
