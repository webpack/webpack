## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] [[12,13] ][13,14] ;[14,15] function[16,24] name[25,38] ([38,39] name[39,40] )[40,41] {[42,43] name[45,50] .[50,51] name[51,55] ([55,56] name[56,57] )[57,58] ;[58,59] }[60,61] ([62,63] function[63,71] ([72,73] name[73,74] )[74,75] {[76,77] for[79,82] ([83,84] var[84,87] name[88,89] =[90,91] num[92,93] ;[93,94] name[95,96] </>/<=/>=[97,98] num[99,100] ;[100,101] name[102,103] ++/--[103,105] )[105,106] {[107,108] if[111,113] ([114,115] name[115,116] .[116,117] name[117,123] </>/<=/>=[124,125] name[126,127] )[127,128] {[129,130] name[134,147] ([147,148] name[148,149] )[149,150] ;[150,151] }[154,155] else[156,160] break[161,166] ;[166,167] }[169,170] }[171,172] )[172,173] ([173,174] string[174,206|175,205]="note {calls.push('block')} end" )[206,207] ;[207,208] name[209,216] .[216,217] name[217,220] ([220,221] name[221,226] )[226,227] ;[227,228] end=229
```

## parses: tree

```
Program[0,229] sourceType="module"
  body[0]: VariableDeclaration[0,15] kind="var"
    declarations: VariableDeclarator[4,14]
      id: Identifier[4,9] name="calls"
      init: ArrayExpression[12,14]
  body[1]: FunctionDeclaration[16,61]
    id: Identifier[25,38] name="finallyNotify"
    params: Identifier[39,40] name="m"
    body: BlockStatement[42,61]
      body: ExpressionStatement[45,59]
        expression: CallExpression[45,58]
          callee: MemberExpression[45,55]
            object: Identifier[45,50] name="calls"
            property: Identifier[51,55] name="push"
          arguments: Identifier[56,57] name="m"
  body[2]: ExpressionStatement[62,208]
    expression: CallExpression[62,207]
      callee: FunctionExpression[63,172]
        params: Identifier[73,74] name="m"
        body: BlockStatement[76,172]
          body: ForStatement[79,170]
            init: VariableDeclaration[84,93] kind="var"
              declarations: VariableDeclarator[88,93]
                id: Identifier[88,89] name="i"
                init: Literal[92,93] value=0 raw="0"
            test: BinaryExpression[95,100] operator="<"
              left: Identifier[95,96] name="i"
              right: Literal[99,100] value=2 raw="2"
            update: UpdateExpression[102,105] operator="++"
              argument: Identifier[102,103] name="i"
            body: BlockStatement[107,170]
              body: IfStatement[111,167]
                test: BinaryExpression[115,127] operator=">"
                  left: MemberExpression[115,123]
                    object: Identifier[115,116] name="m"
                    property: Identifier[117,123] name="length"
                  right: Identifier[126,127] name="i"
                consequent: BlockStatement[129,155]
                  body: ExpressionStatement[134,151]
                    expression: CallExpression[134,150]
                      callee: Identifier[134,147] name="finallyNotify"
                      arguments: Identifier[148,149] name="m"
                alternate: BreakStatement[161,167]
      arguments: Literal[174,206] value="note {calls.push('block')} end" raw="\"note {calls.push('block')} end\""
  body[3]: ExpressionStatement[209,228]
    expression: CallExpression[209,227]
      callee: MemberExpression[209,220]
        object: Identifier[209,216] name="console"
        property: Identifier[217,220] name="log"
      arguments: Identifier[221,226] name="calls"
```

## prints {"mode":"beautify"}: code

```
var calls = [];
function finallyNotify(m) {
  calls.push(m);
}
(
  function(m) {
    for (var i = 0; i < 2; i++) {
      if (m.length > i) {
        finallyNotify(m);
      } else break;
    }
  }
)("note {calls.push('block')} end");
console.log(calls);
```

## prints {"mode":"minify"}: code

```
var calls=[];function finallyNotify(m){calls.push(m)}(function(m){for(var i=0;i<2;i++){if(m.length>i){finallyNotify(m)}else break}})("note {calls.push('block')} end");console.log(calls);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var calls=[];function finallyNotify(l){calls.push(l)}(function(l){for(var i=0;i<2&&l.length>i;i++)finallyNotify("note {calls.push('block')} end")})("note {calls.push('block')} end");console.log(calls);
```

## prints {"mode":"copy"}: code

```
var calls = [];
function finallyNotify(m) {
	calls.push(m);
}
(function (m) {
	for (var i = 0; i < 2; i++) {
		if (m.length > i) {
			finallyNotify(m);
		} else break;
	}
})("note {calls.push('block')} end");
console.log(calls);

```
