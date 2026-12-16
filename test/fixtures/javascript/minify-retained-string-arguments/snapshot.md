## tokenizes: tokens

```
function[0,8] name[9,16] ([16,17] name[17,20] )[20,21] {[22,23] var[25,28] name[29,30] ;[30,31] name[33,36] name[37,38] ;[38,39] ([41,42] {[42,43] name[44,45] ,[45,46] name[47,48] }[49,50] =[51,52] name[53,56] )[56,57] ;[57,58] name[60,67] .[67,68] name[68,71] ([71,72] name[72,73] )[73,74] ;[74,75] }[76,77] name[78,85] ([85,86] {[86,87] name[89,92] name[93,94] ([94,95] )[95,96] {[97,98] var[101,104] name[105,106] =[107,108] string[109,122|110,121]="side effect" ;[122,123] name[126,133] .[133,134] name[134,137] ([137,138] name[138,139] )[139,140] ;[140,141] return[144,150] name[151,152] ;[152,153] }[155,156] ,[156,157] name[159,160] :[160,161] num[162,163] }[164,165] )[165,166] ;[166,167] end=168
```

## parses: tree

```
Program[0,168] sourceType="module"
  body[0]: FunctionDeclaration[0,77]
    id: Identifier[9,16] name="extract"
    params: Identifier[17,20] name="obj"
    body: BlockStatement[22,77]
      body[0]: VariableDeclaration[25,31] kind="var"
        declarations: VariableDeclarator[29,30]
          id: Identifier[29,30] name="a"
      body[1]: VariableDeclaration[33,39] kind="let"
        declarations: VariableDeclarator[37,38]
          id: Identifier[37,38] name="b"
      body[2]: ExpressionStatement[41,58]
        expression: AssignmentExpression[42,56] operator="="
          left: ObjectPattern[42,50]
            properties[0]: Property[44,45] shorthand kind="init"
              key: Identifier[44,45] name="a"
              value: Identifier[44,45] name="a"
            properties[1]: Property[47,48] shorthand kind="init"
              key: Identifier[47,48] name="b"
              value: Identifier[47,48] name="b"
          right: Identifier[53,56] name="obj"
      body[3]: ExpressionStatement[60,75]
        expression: CallExpression[60,74]
          callee: MemberExpression[60,71]
            object: Identifier[60,67] name="console"
            property: Identifier[68,71] name="log"
          arguments: Identifier[72,73] name="b"
  body[1]: ExpressionStatement[78,167]
    expression: CallExpression[78,166]
      callee: Identifier[78,85] name="extract"
      arguments: ObjectExpression[86,165]
        properties[0]: Property[89,156] kind="get"
          key: Identifier[93,94] name="a"
          value: FunctionExpression[94,156]
            body: BlockStatement[97,156]
              body[0]: VariableDeclaration[101,123] kind="var"
                declarations: VariableDeclarator[105,122]
                  id: Identifier[105,106] name="s"
                  init: Literal[109,122] value="side effect" raw="\"side effect\""
              body[1]: ExpressionStatement[126,141]
                expression: CallExpression[126,140]
                  callee: MemberExpression[126,137]
                    object: Identifier[126,133] name="console"
                    property: Identifier[134,137] name="log"
                  arguments: Identifier[138,139] name="s"
              body[2]: ReturnStatement[144,153]
                argument: Identifier[151,152] name="s"
        properties[1]: Property[159,163] kind="init"
          key: Identifier[159,160] name="b"
          value: Literal[162,163] value=4 raw="4"
```

## prints {"mode":"beautify"}: code

```
function extract(obj) {
  var a;
  let b;
  ({ a, b } = obj);
  console.log(b);
}
extract(
  {
    get a() {
      var s = "side effect";
      console.log(s);
      return s;
    },
    b: 4
  }
);
```

## prints {"mode":"minify"}: code

```
function extract(obj){var a;let b;({a,b}=obj);console.log(b)}extract({get a(){var s="side effect";console.log(s);return s},b:4});
```

## prints {"mode":"minify","compress":{"defaults":false,"pure_getters":false,"unused":true},"mangle":false}: code

```
function extract(obj){var a;let b;({a,b}=obj);console.log(b)}extract({get a(){var s="side effect";console.log(s);return s},b:4});
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function extract(e){var o;let t;({a:o,b:t}=e),console.log(t)}extract({get a(){var e="side effect";return console.log(e),e},b:4});
```

## prints {"mode":"copy"}: code

```
function extract(obj) {
	var a;
	let b;
	({ a, b } = obj);
	console.log(b);
}
extract({
	get a() {
		var s = "side effect";
		console.log(s);
		return s;
	},
	b: 4
});

```
