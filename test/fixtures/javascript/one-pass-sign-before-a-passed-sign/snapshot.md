## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] function[11,19] name[20,27] ([27,28] )[28,29] {[30,31] var[33,36] name[37,42] =[43,44] comment[45,55|47,53|45,47]/* +/-[56,57] name[57,58] ;[58,59] return[61,67] ([68,69] function[69,77] ([78,79] name[79,80] )[80,81] {[82,83] return[86,92] +/-[93,94] name[94,95] ;[95,96] }[98,99] )[99,100] ([100,101] name[101,106] )[106,107] ;[107,108] }[109,110] name[111,118] .[118,119] name[119,122] ([122,123] name[123,130] ([130,131] )[131,132] ,[132,133] name[134,141] ([141,142] )[142,143] ,[143,144] name[145,146] )[146,147] ;[147,148] end=149
```

## parses: tree

```
Program[0,149] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="x"
      init: Literal[8,9] value=4 raw="4"
  body[1]: FunctionDeclaration[11,110]
    id: Identifier[20,27] name="negated"
    body: BlockStatement[30,110]
      body[0]: VariableDeclaration[33,59] kind="var"
        declarations: VariableDeclarator[37,58]
          id: Identifier[37,42] name="value"
          init: UnaryExpression[56,58] prefix operator="-"
            argument: Identifier[57,58] name="x"
      body[1]: ReturnStatement[61,108]
        argument: CallExpression[68,107]
          callee: FunctionExpression[69,99]
            params: Identifier[79,80] name="p"
            body: BlockStatement[82,99]
              body: ReturnStatement[86,96]
                argument: UnaryExpression[93,95] prefix operator="-"
                  argument: Identifier[94,95] name="p"
          arguments: Identifier[101,106] name="value"
  body[2]: ExpressionStatement[111,148]
    expression: CallExpression[111,147]
      callee: MemberExpression[111,122]
        object: Identifier[111,118] name="console"
        property: Identifier[119,122] name="log"
      arguments[0]: CallExpression[123,132]
        callee: Identifier[123,130] name="negated"
      arguments[1]: CallExpression[134,143]
        callee: Identifier[134,141] name="negated"
      arguments[2]: Identifier[145,146] name="x"
```

## prints {"mode":"beautify"}: code

```
var x = 4;
function negated() {
  var value = -x;
  return function (p) {
    return -p;
  }(value);
}
console.log(negated(), negated(), x);
```

## prints {"mode":"minify"}: code

```
var x=4;function negated(){var value=-x;return function(p){return-p}(value)}console.log(negated(),negated(),x);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var x=4;function negated(){return- -x}console.log(negated(),negated(),x);
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"}}: code

```
var x=4;function negated(){return-/* kept */-x}console.log(negated(),negated(),x);
```

## prints {"mode":"copy"}: code

```
var x = 4;
function negated() {
	var value = /* kept */ -x;
	return (function (p) {
		return -p;
	})(value);
}
console.log(negated(), negated(), x);

```
