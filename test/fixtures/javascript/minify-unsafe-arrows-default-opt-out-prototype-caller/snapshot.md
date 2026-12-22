## tokenizes: tokens

```
function[0,8] name[9,16] ([16,17] )[17,18] {[18,19] var[19,22] name[23,24] =[24,25] name[25,32] .[32,33] name[33,39] ;[39,40] return[40,46] typeof[47,53] name[54,55] .[55,56] name[56,65] +/-[65,66] string[66,69|67,68]=":" +/-[69,70] name[70,71] .[71,72] name[72,81] [[81,82] num[82,83] ][83,84] }[84,85] var[85,88] name[89,90] =[90,91] function[91,99] ([99,100] name[100,101] )[101,102] {[102,103] return[103,109] name[110,117] ([117,118] )[118,119] }[119,120] ,[120,121] name[121,122] =[122,123] function[123,131] ([131,132] )[132,133] {[133,134] }[134,135] ;[135,136] name[136,143] .[143,144] name[144,147] ([147,148] name[148,149] ([149,150] num[150,151] )[151,152] ,[152,153] new[153,156] name[157,158] ([158,159] )[159,160] instanceof[161,171] name[172,173] )[173,174] end=175
```

## parses: tree

```
Program[0,175] sourceType="module"
  body[0]: FunctionDeclaration[0,85]
    id: Identifier[9,16] name="inspect"
    body: BlockStatement[18,85]
      body[0]: VariableDeclaration[19,40] kind="var"
        declarations: VariableDeclarator[23,39]
          id: Identifier[23,24] name="f"
          init: MemberExpression[25,39]
            object: Identifier[25,32] name="inspect"
            property: Identifier[33,39] name="caller"
      body[1]: ReturnStatement[40,84]
        argument: BinaryExpression[47,84] operator="+"
          left: BinaryExpression[47,69] operator="+"
            left: UnaryExpression[47,65] prefix operator="typeof"
              argument: MemberExpression[54,65]
                object: Identifier[54,55] name="f"
                property: Identifier[56,65] name="prototype"
            right: Literal[66,69] value=":" raw="\":\""
          right: MemberExpression[70,84] computed
            object: MemberExpression[70,81]
              object: Identifier[70,71] name="f"
              property: Identifier[72,81] name="arguments"
            property: Literal[82,83] value=0 raw="0"
  body[1]: VariableDeclaration[85,136] kind="var"
    declarations[0]: VariableDeclarator[89,120]
      id: Identifier[89,90] name="f"
      init: FunctionExpression[91,120]
        params: Identifier[100,101] name="x"
        body: BlockStatement[102,120]
          body: ReturnStatement[103,119]
            argument: CallExpression[110,119]
              callee: Identifier[110,117] name="inspect"
    declarations[1]: VariableDeclarator[121,135]
      id: Identifier[121,122] name="C"
      init: FunctionExpression[123,135]
        body: BlockStatement[133,135]
  body[2]: ExpressionStatement[136,174]
    expression: CallExpression[136,174]
      callee: MemberExpression[136,147]
        object: Identifier[136,143] name="console"
        property: Identifier[144,147] name="log"
      arguments[0]: CallExpression[148,152]
        callee: Identifier[148,149] name="f"
        arguments: Literal[150,151] value=7 raw="7"
      arguments[1]: BinaryExpression[153,173] operator="instanceof"
        left: NewExpression[153,160]
          callee: Identifier[157,158] name="C"
        right: Identifier[172,173] name="C"
```

## prints {"mode":"beautify"}: code

```
function inspect() {
  var f = inspect.caller;
  return typeof f.prototype + ":" + f.arguments[0];
}
var f = function (x) {
  return inspect();
},
C = function () {};
console.log(f(7), new C() instanceof C);
```

## prints {"mode":"minify"}: code

```
function inspect(){var f=inspect.caller;return typeof f.prototype+":"+f.arguments[0]}var f=function(x){return inspect()},C=function(){};console.log(f(7),new C instanceof C);
```

## prints {"mode":"minify","module":false,"ecma":2020,"mangle":false,"compress":{"defaults":false}}: code

```
function inspect(){var f=inspect.caller;return typeof f.prototype+`:`+f.arguments[0]}var f=function(x){return inspect()},C=function(){};console.log(f(7),new C instanceof C);
```

## prints {"mode":"minify","module":false,"ecma":2020,"mangle":false,"compress":{"defaults":false,"unsafe_arrows":false}}: code

```
function inspect(){var f=inspect.caller;return typeof f.prototype+`:`+f.arguments[0]}var f=function(x){return inspect()},C=function(){};console.log(f(7),new C instanceof C);
```

## prints {"mode":"minify","module":false,"ecma":5,"mangle":false,"compress":{"defaults":false,"unsafe_arrows":true}}: code

```
function inspect(){var f=inspect.caller;return typeof f.prototype+":"+f.arguments[0]}var f=function(x){return inspect()},C=function(){};console.log(f(7),new C instanceof C);
```

## prints {"mode":"minify","module":false,"ecma":2020,"mangle":false,"compress":{"defaults":false,"unsafe":true}}: code

```
function inspect(){var f=inspect.caller;return typeof f.prototype+`:`+f.arguments[0]}var f=function(x){return inspect()},C=function(){};console.log(f(7),new C instanceof C);
```

## prints {"mode":"copy"}: code

```
function inspect(){var f=inspect.caller;return typeof f.prototype+":"+f.arguments[0]}var f=function(x){return inspect()},C=function(){};console.log(f(7),new C() instanceof C)

```

## prints {"mode":"minify","module":false,"compress":{"defaults":false},"mangle":false}: code

```
function inspect(){var f=inspect.caller;return typeof f.prototype+":"+f.arguments[0]}var f=function(x){return inspect()},C=function(){};console.log(f(7),new C instanceof C);
```

## prints {"mode":"minify","module":false,"compress":{"defaults":false,"unsafe_arrows":false},"mangle":false}: code

```
function inspect(){var f=inspect.caller;return typeof f.prototype+":"+f.arguments[0]}var f=function(x){return inspect()},C=function(){};console.log(f(7),new C instanceof C);
```

## prints {"mode":"minify","module":false,"compress":{"defaults":false,"unsafe":true},"mangle":false}: code

```
function inspect(){var f=inspect.caller;return typeof f.prototype+":"+f.arguments[0]}var f=function(x){return inspect()},C=function(){};console.log(f(7),new C instanceof C);
```
