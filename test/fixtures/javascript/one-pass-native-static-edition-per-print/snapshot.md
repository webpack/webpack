## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,29] ([29,30] )[30,31] {[32,33] name[35,38] .[38,39] name[39,43] ([43,44] string[44,52|45,51]="effect" )[52,53] ;[53,54] return[56,62] num[63,64] ;[64,65] }[66,67] function[68,76] name[77,78] ([78,79] )[79,80] {[81,82] var[84,87] name[88,89] =[90,91] name[92,98] ([98,99] )[99,100] ;[100,101] return[103,109] name[110,117] .[117,118] name[118,131] ([131,132] name[132,133] )[133,134] ;[134,135] }[136,137] name[138,145] .[145,146] name[146,149] ([149,150] typeof[150,156] name[157,158] ([158,159] )[159,160] ,[160,161] name[162,165] .[165,166] name[166,170] ([170,171] string[171,174|172,173]="," )[174,175] )[175,176] ;[176,177] end=178
```

## parses: tree

```
Program[0,178] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,67]
    id: Identifier[23,29] name="effect"
    body: BlockStatement[32,67]
      body[0]: ExpressionStatement[35,54]
        expression: CallExpression[35,53]
          callee: MemberExpression[35,43]
            object: Identifier[35,38] name="log"
            property: Identifier[39,43] name="push"
          arguments: Literal[44,52] value="effect" raw="\"effect\""
      body[1]: ReturnStatement[56,65]
        argument: Literal[63,64] value=1 raw="1"
  body[2]: FunctionDeclaration[68,137]
    id: Identifier[77,78] name="f"
    body: BlockStatement[81,137]
      body[0]: VariableDeclaration[84,101] kind="var"
        declarations: VariableDeclarator[88,100]
          id: Identifier[88,89] name="v"
          init: CallExpression[92,100]
            callee: Identifier[92,98] name="effect"
      body[1]: ReturnStatement[103,135]
        argument: CallExpression[110,134]
          callee: MemberExpression[110,131]
            object: Identifier[110,117] name="Promise"
            property: Identifier[118,131] name="withResolvers"
          arguments: Identifier[132,133] name="v"
  body[3]: ExpressionStatement[138,177]
    expression: CallExpression[138,176]
      callee: MemberExpression[138,149]
        object: Identifier[138,145] name="console"
        property: Identifier[146,149] name="log"
      arguments[0]: UnaryExpression[150,160] prefix operator="typeof"
        argument: CallExpression[157,160]
          callee: Identifier[157,158] name="f"
      arguments[1]: CallExpression[162,175]
        callee: MemberExpression[162,170]
          object: Identifier[162,165] name="log"
          property: Identifier[166,170] name="join"
        arguments: Literal[171,174] value="," raw="\",\""
```

## prints {"mode":"beautify"}: code

```
var log = [];
function effect() {
  log.push("effect");
  return 1;
}
function f() {
  var v = effect();
  return Promise.withResolvers(v);
}
console.log(typeof f(), log.join(","));
```

## prints {"mode":"minify"}: code

```
var log=[];function effect(){log.push("effect");return 1}function f(){var v=effect();return Promise.withResolvers(v)}console.log(typeof f(),log.join(","));
```

## prints {"mode":"minify","compress":{"builtinsEcma":2024},"mangle":false}: code

```
var log=[];function effect(){return log.push("effect"),1}function f(){return Promise.withResolvers(effect())}console.log(typeof f(),log.join(","));
```

## prints {"mode":"minify","compress":{"builtinsEcma":5},"mangle":false}: code

```
var log=[];function effect(){return log.push("effect"),1}function f(){var v=effect();return Promise.withResolvers(v)}console.log(typeof f(),log.join(","));
```

## prints {"mode":"minify","compress":{"builtinsEcma":2024,"toplevel":true},"mangle":{"toplevel":true}}: code

```
var e=[];console.log(typeof Promise.withResolvers((e.push("effect"),1)),e.join(","));
```

## prints {"mode":"minify","compress":{"builtinsEcma":5,"toplevel":true},"mangle":{"toplevel":true}}: code

```
var e=[];console.log(typeof function(){var o=(e.push("effect"),1);return Promise.withResolvers(o)}(),e.join(","));
```

## prints {"mode":"copy"}: code

```
var log = [];
function effect() {
	log.push("effect");
	return 1;
}
function f() {
	var v = effect();
	return Promise.withResolvers(v);
}
console.log(typeof f(), log.join(","));

```
