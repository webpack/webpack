## tokenizes: tokens

```
var[0,3] name[4,8] =[9,10] [[11,12] ][12,13] ;[13,14] function[15,23] name[24,28] ([28,29] name[29,35] )[35,36] {[37,38] var[40,43] name[44,47] ;[47,48] name[50,53] :[53,54] name[55,60] :[60,61] for[62,65] ([66,67] name[67,70] in[71,73] name[74,80] )[80,81] name[82,86] .[86,87] name[87,91] ([91,92] name[92,95] )[95,96] ;[96,97] return[99,105] name[106,109] ;[109,110] }[111,112] function[113,121] name[122,128] ([128,129] name[129,135] )[135,136] {[137,138] var[140,143] name[144,149] ;[149,150] name[152,157] :[157,158] for[159,162] ([163,164] name[164,169] in[170,172] name[173,179] )[179,180] {[181,182] for[185,188] ([189,190] ;[190,191] ;[191,192] )[192,193] break[194,199] name[200,205] ;[205,206] }[208,209] return[211,217] name[218,223] ;[223,224] }[225,226] name[227,234] .[234,235] name[235,238] ([238,239] name[239,243] ([243,244] {[244,245] name[246,247] :[247,248] num[249,250] ,[250,251] name[252,253] :[253,254] num[255,256] }[257,258] )[258,259] ,[259,260] name[261,267] ([267,268] {[268,269] name[270,271] :[271,272] num[273,274] }[275,276] )[276,277] ,[277,278] name[279,283] .[283,284] name[284,288] ([288,289] )[289,290] )[290,291] ;[291,292] end=293
```

## parses: tree

```
Program[0,293] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,8] name="seen"
      init: ArrayExpression[11,13]
  body[1]: FunctionDeclaration[15,112]
    id: Identifier[24,28] name="last"
    params: Identifier[29,35] name="object"
    body: BlockStatement[37,112]
      body[0]: VariableDeclaration[40,48] kind="var"
        declarations: VariableDeclarator[44,47]
          id: Identifier[44,47] name="key"
      body[1]: LabeledStatement[50,97]
        label: Identifier[50,53] name="key"
        body: LabeledStatement[55,97]
          label: Identifier[55,60] name="inner"
          body: ForInStatement[62,97]
            left: Identifier[67,70] name="key"
            right: Identifier[74,80] name="object"
            body: ExpressionStatement[82,97]
              expression: CallExpression[82,96]
                callee: MemberExpression[82,91]
                  object: Identifier[82,86] name="seen"
                  property: Identifier[87,91] name="push"
                arguments: Identifier[92,95] name="key"
      body[2]: ReturnStatement[99,110]
        argument: Identifier[106,109] name="key"
  body[2]: FunctionDeclaration[113,226]
    id: Identifier[122,128] name="broken"
    params: Identifier[129,135] name="object"
    body: BlockStatement[137,226]
      body[0]: VariableDeclaration[140,150] kind="var"
        declarations: VariableDeclarator[144,149]
          id: Identifier[144,149] name="other"
      body[1]: LabeledStatement[152,209]
        label: Identifier[152,157] name="other"
        body: ForInStatement[159,209]
          left: Identifier[164,169] name="other"
          right: Identifier[173,179] name="object"
          body: BlockStatement[181,209]
            body: ForStatement[185,206]
              body: BreakStatement[194,206]
                label: Identifier[200,205] name="other"
      body[2]: ReturnStatement[211,224]
        argument: Identifier[218,223] name="other"
  body[3]: ExpressionStatement[227,292]
    expression: CallExpression[227,291]
      callee: MemberExpression[227,238]
        object: Identifier[227,234] name="console"
        property: Identifier[235,238] name="log"
      arguments[0]: CallExpression[239,259]
        callee: Identifier[239,243] name="last"
        arguments: ObjectExpression[244,258]
          properties[0]: Property[246,250] kind="init"
            key: Identifier[246,247] name="a"
            value: Literal[249,250] value=1 raw="1"
          properties[1]: Property[252,256] kind="init"
            key: Identifier[252,253] name="b"
            value: Literal[255,256] value=2 raw="2"
      arguments[1]: CallExpression[261,277]
        callee: Identifier[261,267] name="broken"
        arguments: ObjectExpression[268,276]
          properties: Property[270,274] kind="init"
            key: Identifier[270,271] name="c"
            value: Literal[273,274] value=3 raw="3"
      arguments[2]: CallExpression[279,290]
        callee: MemberExpression[279,288]
          object: Identifier[279,283] name="seen"
          property: Identifier[284,288] name="join"
```

## prints {"mode":"beautify"}: code

```
var seen = [];
function last(object) {
  var key;
  key: inner: for (key in object) seen.push(key);
  return key;
}
function broken(object) {
  var other;
  other: for (other in object) {
    for (;;) break other;
  }
  return other;
}
console.log(last({ a: 1, b: 2 }), broken({ c: 3 }), seen.join());
```

## prints {"mode":"minify"}: code

```
var seen=[];function last(object){var key;key:inner:for(key in object)seen.push(key);return key}function broken(object){var other;other:for(other in object){for(;;)break other}return other}console.log(last({a:1,b:2}),broken({c:3}),seen.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var seen=[];function last(object){for(var key in object)seen.push(key);return key}function broken(object){var other;other:for(other in object)for(;;)break other;return other}console.log(last({a:1,b:2}),broken({c:3}),seen.join());
```

## prints {"mode":"copy"}: code

```
var seen = [];
function last(object) {
	var key;
	key: inner: for (key in object) seen.push(key);
	return key;
}
function broken(object) {
	var other;
	other: for (other in object) {
		for (;;) break other;
	}
	return other;
}
console.log(last({ a: 1, b: 2 }), broken({ c: 3 }), seen.join());

```
