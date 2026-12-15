## tokenizes: tokens

```
var[0,3] name[4,8] =[9,10] [[11,12] ][12,13] ;[13,14] ([15,16] function[16,24] name[25,26] ([26,27] )[27,28] {[29,30] name[32,36] .[36,37] name[37,41] ([41,42] typeof[42,48] name[49,50] )[50,51] ;[51,52] try[54,57] {[58,59] name[62,66] .[66,67] name[67,71] ([71,72] typeof[72,78] name[79,80] )[80,81] ;[81,82] }[84,85] catch[86,91] ([92,93] name[93,94] )[94,95] {[96,97] name[100,104] .[104,105] name[105,109] ([109,110] name[110,111] )[111,112] ;[112,113] }[115,116] }[117,118] )[118,119] ([119,120] )[120,121] ;[121,122] name[123,130] .[130,131] name[131,134] ([134,135] name[135,139] )[139,140] ;[140,141] end=142
```

## parses: tree

```
Program[0,142] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,8] name="seen"
      init: ArrayExpression[11,13]
  body[1]: ExpressionStatement[15,122]
    expression: CallExpression[15,121]
      callee: FunctionExpression[16,118]
        id: Identifier[25,26] name="f"
        body: BlockStatement[29,118]
          body[0]: ExpressionStatement[32,52]
            expression: CallExpression[32,51]
              callee: MemberExpression[32,41]
                object: Identifier[32,36] name="seen"
                property: Identifier[37,41] name="push"
              arguments: UnaryExpression[42,50] prefix operator="typeof"
                argument: Identifier[49,50] name="f"
          body[1]: TryStatement[54,116]
            block: BlockStatement[58,85]
              body: ExpressionStatement[62,82]
                expression: CallExpression[62,81]
                  callee: MemberExpression[62,71]
                    object: Identifier[62,66] name="seen"
                    property: Identifier[67,71] name="push"
                  arguments: UnaryExpression[72,80] prefix operator="typeof"
                    argument: Identifier[79,80] name="f"
            handler: CatchClause[86,116]
              param: Identifier[93,94] name="f"
              body: BlockStatement[96,116]
                body: ExpressionStatement[100,113]
                  expression: CallExpression[100,112]
                    callee: MemberExpression[100,109]
                      object: Identifier[100,104] name="seen"
                      property: Identifier[105,109] name="push"
                    arguments: Identifier[110,111] name="f"
  body[2]: ExpressionStatement[123,141]
    expression: CallExpression[123,140]
      callee: MemberExpression[123,134]
        object: Identifier[123,130] name="console"
        property: Identifier[131,134] name="log"
      arguments: Identifier[135,139] name="seen"
```

## prints {"mode":"beautify"}: code

```
var seen = [];
(
  function f() {
    seen.push(typeof f);
    try {
      seen.push(typeof f);
    } catch (f) {
      seen.push(f);
    }
  }
)();
console.log(seen);
```

## prints {"mode":"minify"}: code

```
var seen=[];(function f(){seen.push(typeof f);try{seen.push(typeof f)}catch(f){seen.push(f)}})();console.log(seen);
```

## prints {"mode":"minify","compress":{},"mangle":true,"safari10":true}: code

```
var seen=[];(function e(){seen.push(typeof e);try{seen.push(typeof e)}catch(e){seen.push(e)}})();console.log(seen);
```

## prints {"mode":"copy"}: code

```
var seen = [];
(function f() {
	seen.push(typeof f);
	try {
		seen.push(typeof f);
	} catch (f) {
		seen.push(f);
	}
})();
console.log(seen);

```
