## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] )[16,17] {[18,19] name[21,28] .[28,29] name[29,32] ([32,33] name[33,37] ([37,38] num[38,39] )[39,40] )[40,41] ;[41,42] }[43,44] try[45,48] {[49,50] name[52,58] ([58,59] )[59,60] ;[60,61] }[62,63] catch[64,69] ([70,71] name[71,76] )[76,77] {[78,79] name[81,88] .[88,89] name[89,92] ([92,93] name[93,98] .[98,99] name[99,103] )[103,104] ;[104,105] }[106,107] name[108,111] name[112,116] =[117,118] function[119,127] ([128,129] )[129,130] {[131,132] var[134,137] name[138,143] =[144,145] num[146,147] ;[147,148] return[150,156] name[157,162] ;[162,163] }[164,165] ;[165,166] name[167,173] ([173,174] )[174,175] ;[175,176] end=177
```

## parses: tree

```
Program[0,177] sourceType="module"
  body[0]: FunctionDeclaration[0,44]
    id: Identifier[9,15] name="invoke"
    body: BlockStatement[18,44]
      body: ExpressionStatement[21,42]
        expression: CallExpression[21,41]
          callee: MemberExpression[21,32]
            object: Identifier[21,28] name="console"
            property: Identifier[29,32] name="log"
          arguments: CallExpression[33,40]
            callee: Identifier[33,37] name="read"
            arguments: Literal[38,39] value=1 raw="1"
  body[1]: TryStatement[45,107]
    block: BlockStatement[49,63]
      body: ExpressionStatement[52,61]
        expression: CallExpression[52,60]
          callee: Identifier[52,58] name="invoke"
    handler: CatchClause[64,107]
      param: Identifier[71,76] name="error"
      body: BlockStatement[78,107]
        body: ExpressionStatement[81,105]
          expression: CallExpression[81,104]
            callee: MemberExpression[81,92]
              object: Identifier[81,88] name="console"
              property: Identifier[89,92] name="log"
            arguments: MemberExpression[93,103]
              object: Identifier[93,98] name="error"
              property: Identifier[99,103] name="name"
  body[2]: VariableDeclaration[108,166] kind="let"
    declarations: VariableDeclarator[112,165]
      id: Identifier[112,116] name="read"
      init: FunctionExpression[119,165]
        body: BlockStatement[131,165]
          body[0]: VariableDeclaration[134,148] kind="var"
            declarations: VariableDeclarator[138,147]
              id: Identifier[138,143] name="local"
              init: Literal[146,147] value=1 raw="1"
          body[1]: ReturnStatement[150,163]
            argument: Identifier[157,162] name="local"
  body[3]: ExpressionStatement[167,176]
    expression: CallExpression[167,175]
      callee: Identifier[167,173] name="invoke"
```

## prints {"mode":"beautify"}: code

```
function invoke() {
  console.log(read(1));
}
try {
  invoke();
} catch (error) {
  console.log(error.name);
}
let read = function () {
  var local = 1;
  return local;
};
invoke();
```

## prints {"mode":"minify"}: code

```
function invoke(){console.log(read(1))}try{invoke()}catch(error){console.log(error.name)}let read=function(){var local=1;return local};invoke();
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true}: code

```
function o(){console.log(e())}try{o()}catch(o){console.log(o.name)}let e=function(){return 1};o();
```

## prints {"mode":"copy"}: code

```
function invoke() {
	console.log(read(1));
}
try {
	invoke();
} catch (error) {
	console.log(error.name);
}
let read = function () {
	var local = 1;
	return local;
};
invoke();

```
