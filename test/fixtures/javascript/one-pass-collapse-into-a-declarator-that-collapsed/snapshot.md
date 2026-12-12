## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] )[13,14] {[15,16] var[18,21] name[22,23] =[24,25] num[26,29] ;[29,30] var[32,35] name[36,37] =[38,39] name[40,41] ++/--[41,43] ,[43,44] name[47,48] =[49,50] name[51,52] ;[52,53] return[55,61] [[62,63] name[63,64] ,[64,65] name[66,67] ][67,68] ;[68,69] }[70,71] function[72,80] name[81,85] ([85,86] )[86,87] {[88,89] var[91,94] name[95,96] =[97,98] num[99,102] ;[102,103] var[105,108] name[109,110] =[111,112] name[113,114] ++/--[114,116] ;[116,117] var[119,122] name[123,124] =[125,126] name[127,128] ;[128,129] return[131,137] [[138,139] name[139,140] ,[140,141] name[142,143] ][143,144] ;[144,145] }[146,147] name[148,155] .[155,156] name[156,159] ([159,160] name[160,163] ([163,164] )[164,165] ,[165,166] name[167,171] ([171,172] )[172,173] )[173,174] ;[174,175] end=176
```

## parses: tree

```
Program[0,176] sourceType="module"
  body[0]: FunctionDeclaration[0,71]
    id: Identifier[9,12] name="run"
    body: BlockStatement[15,71]
      body[0]: VariableDeclaration[18,30] kind="var"
        declarations: VariableDeclarator[22,29]
          id: Identifier[22,23] name="a"
          init: Literal[26,29] value=100 raw="100"
      body[1]: VariableDeclaration[32,53] kind="var"
        declarations[0]: VariableDeclarator[36,43]
          id: Identifier[36,37] name="t"
          init: UpdateExpression[40,43] operator="++"
            argument: Identifier[40,41] name="a"
        declarations[1]: VariableDeclarator[47,52]
          id: Identifier[47,48] name="b"
          init: Identifier[51,52] name="t"
      body[2]: ReturnStatement[55,69]
        argument: ArrayExpression[62,68]
          elements[0]: Identifier[63,64] name="a"
          elements[1]: Identifier[66,67] name="b"
  body[1]: FunctionDeclaration[72,147]
    id: Identifier[81,85] name="wrap"
    body: BlockStatement[88,147]
      body[0]: VariableDeclaration[91,103] kind="var"
        declarations: VariableDeclarator[95,102]
          id: Identifier[95,96] name="a"
          init: Literal[99,102] value=100 raw="100"
      body[1]: VariableDeclaration[105,117] kind="var"
        declarations: VariableDeclarator[109,116]
          id: Identifier[109,110] name="b"
          init: UpdateExpression[113,116] operator="++"
            argument: Identifier[113,114] name="a"
      body[2]: VariableDeclaration[119,129] kind="var"
        declarations: VariableDeclarator[123,128]
          id: Identifier[123,124] name="t"
          init: Identifier[127,128] name="b"
      body[3]: ReturnStatement[131,145]
        argument: ArrayExpression[138,144]
          elements[0]: Identifier[139,140] name="a"
          elements[1]: Identifier[142,143] name="t"
  body[2]: ExpressionStatement[148,175]
    expression: CallExpression[148,174]
      callee: MemberExpression[148,159]
        object: Identifier[148,155] name="console"
        property: Identifier[156,159] name="log"
      arguments[0]: CallExpression[160,165]
        callee: Identifier[160,163] name="run"
      arguments[1]: CallExpression[167,173]
        callee: Identifier[167,171] name="wrap"
```

## prints {"mode":"beautify"}: code

```
function run() {
  var a = 100;
  var t = a++, b = t;
  return [a, b];
}
function wrap() {
  var a = 100;
  var b = a++;
  var t = b;
  return [a, t];
}
console.log(run(), wrap());
```

## prints {"mode":"minify"}: code

```
function run(){var a=100;var t=a++,b=t;return[a,b]}function wrap(){var a=100;var b=a++;var t=b;return[a,t]}console.log(run(),wrap());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function run(){var a=100,t=a++;return[a,t]}function wrap(){var a=100,b=a++;return[a,b]}console.log(run(),wrap());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function run(){var a=100,r=a++;return[a,r]}function wrap(){var a=100,r=a++;return[a,r]}console.log(run(),wrap());
```

## prints {"mode":"copy"}: code

```
function run() {
	var a = 100;
	var t = a++,
		b = t;
	return [a, b];
}
function wrap() {
	var a = 100;
	var b = a++;
	var t = b;
	return [a, t];
}
console.log(run(), wrap());

```
