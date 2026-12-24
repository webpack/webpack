## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[14,15] if[17,19] ([20,21] name[21,22] )[22,23] return[24,30] ;[30,31] var[33,36] name[37,38] ;[38,39] }[40,41] function[42,50] name[51,52] ([52,53] name[53,54] ,[54,55] name[56,57] )[57,58] {[59,60] while[62,67] ([68,69] name[69,70] )[70,71] {[72,73] if[76,78] ([79,80] name[80,81] )[81,82] continue[83,91] ;[91,92] var[95,98] name[99,100] =[101,102] name[103,104] ([104,105] )[105,106] ;[106,107] }[109,110] }[111,112] function[113,121] name[122,123] ([123,124] name[124,125] )[125,126] {[127,128] if[130,132] ([133,134] name[134,135] )[135,136] return[137,143] ;[143,144] name[146,149] name[150,151] =[152,153] name[154,155] ([155,156] )[156,157] ;[157,158] name[160,163] ([163,164] name[164,165] )[165,166] ;[166,167] }[168,169] end=170
```

## parses: tree

```
Program[0,170] sourceType="module"
  body[0]: FunctionDeclaration[0,41]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="y"
    body: BlockStatement[14,41]
      body[0]: IfStatement[17,31]
        test: Identifier[21,22] name="y"
        consequent: ReturnStatement[24,31]
      body[1]: VariableDeclaration[33,39] kind="var"
        declarations: VariableDeclarator[37,38]
          id: Identifier[37,38] name="y"
  body[1]: FunctionDeclaration[42,112]
    id: Identifier[51,52] name="g"
    params[0]: Identifier[53,54] name="x"
    params[1]: Identifier[56,57] name="y"
    body: BlockStatement[59,112]
      body: WhileStatement[62,110]
        test: Identifier[69,70] name="x"
        body: BlockStatement[72,110]
          body[0]: IfStatement[76,92]
            test: Identifier[80,81] name="y"
            consequent: ContinueStatement[83,92]
          body[1]: VariableDeclaration[95,107] kind="var"
            declarations: VariableDeclarator[99,106]
              id: Identifier[99,100] name="y"
              init: CallExpression[103,106]
                callee: Identifier[103,104] name="x"
  body[2]: FunctionDeclaration[113,169]
    id: Identifier[122,123] name="h"
    params: Identifier[124,125] name="y"
    body: BlockStatement[127,169]
      body[0]: IfStatement[130,144]
        test: Identifier[134,135] name="y"
        consequent: ReturnStatement[137,144]
      body[1]: VariableDeclaration[146,158] kind="let"
        declarations: VariableDeclarator[150,157]
          id: Identifier[150,151] name="z"
          init: CallExpression[154,157]
            callee: Identifier[154,155] name="y"
      body[2]: ExpressionStatement[160,167]
        expression: CallExpression[160,166]
          callee: Identifier[160,163] name="use"
          arguments: Identifier[164,165] name="z"
```

## prints {"mode":"beautify"}: code

```
function f(y) {
  if (y) return;
  var y;
}
function g(x, y) {
  while (x) {
    if (y) continue;
    var y = x();
  }
}
function h(y) {
  if (y) return;
  let z = y();
  use(z);
}
```

## prints {"mode":"minify"}: code

```
function f(y){if(y)return;var y}function g(x,y){while(x){if(y)continue;var y=x()}}function h(y){if(y)return;let z=y();use(z)}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
function f(y){}function g(x,y){for(;x;)if(!y)y=x()}function h(y){if(y)return;let z=y();use(z)}
```

## prints {"mode":"copy"}: code

```
function f(y) {
	if (y) return;
	var y;
}
function g(x, y) {
	while (x) {
		if (y) continue;
		var y = x();
	}
}
function h(y) {
	if (y) return;
	let z = y();
	use(z);
}

```
