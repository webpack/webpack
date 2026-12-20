## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[14,15] ,[15,16] name[17,18] )[18,19] {[20,21] return[23,29] num[30,31] +/-[32,33] +/-[34,35] ([35,36] name[36,37] *[38,39] name[40,41] ([41,42] )[42,43] *[44,45] name[46,47] )[47,48] ;[48,49] }[50,51] name[52,59] .[59,60] name[60,63] ([63,64] name[66,67] ([67,68] {[71,72] name[76,83] ([83,84] )[84,85] {[86,87] name[92,99] .[99,100] name[100,103] ([103,104] string[104,107|105,106]="a" )[107,108] ;[108,109] return[114,120] num[121,122] ;[122,123] }[127,128] }[131,132] ,[132,133] function[136,144] ([145,146] )[146,147] {[148,149] name[153,160] .[160,161] name[161,164] ([164,165] string[165,168|166,167]="b" )[168,169] ;[169,170] return[174,180] num[181,182] ;[182,183] }[186,187] ,[187,188] num[191,192] )[194,195] )[196,197] ;[197,198] end=199
```

## parses: tree

```
Program[0,199] sourceType="module"
  body[0]: FunctionDeclaration[0,51]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[14,15] name="b"
    params[2]: Identifier[17,18] name="c"
    body: BlockStatement[20,51]
      body: ReturnStatement[23,49]
        argument: BinaryExpression[30,48] operator="+"
          left: Literal[30,31] value=1 raw="1"
          right: UnaryExpression[34,48] prefix operator="-"
            argument: BinaryExpression[36,47] operator="*"
              left: BinaryExpression[36,43] operator="*"
                left: Identifier[36,37] name="a"
                right: CallExpression[40,43]
                  callee: Identifier[40,41] name="b"
              right: Identifier[46,47] name="c"
  body[1]: ExpressionStatement[52,198]
    expression: CallExpression[52,197]
      callee: MemberExpression[52,63]
        object: Identifier[52,59] name="console"
        property: Identifier[60,63] name="log"
      arguments: CallExpression[66,195]
        callee: Identifier[66,67] name="f"
        arguments[0]: ObjectExpression[71,132]
          properties: Property[76,128] method kind="init"
            key: Identifier[76,83] name="valueOf"
            value: FunctionExpression[83,128]
              body: BlockStatement[86,128]
                body[0]: ExpressionStatement[92,109]
                  expression: CallExpression[92,108]
                    callee: MemberExpression[92,103]
                      object: Identifier[92,99] name="console"
                      property: Identifier[100,103] name="log"
                    arguments: Literal[104,107] value="a" raw="\"a\""
                body[1]: ReturnStatement[114,123]
                  argument: Literal[121,122] value=2 raw="2"
        arguments[1]: FunctionExpression[136,187]
          body: BlockStatement[148,187]
            body[0]: ExpressionStatement[153,170]
              expression: CallExpression[153,169]
                callee: MemberExpression[153,164]
                  object: Identifier[153,160] name="console"
                  property: Identifier[161,164] name="log"
                arguments: Literal[165,168] value="b" raw="\"b\""
            body[1]: ReturnStatement[174,183]
              argument: Literal[181,182] value=3 raw="3"
        arguments[2]: Literal[191,192] value=4 raw="4"
```

## prints {"mode":"beautify"}: code

```
function f(a, b, c) {
  return 1 + -(a * b() * c);
}
console.log(
  f(
    {
      valueOf() {
        console.log("a");
        return 2;
      },
    },
    function () {
      console.log("b");
      return 3;
    },
    4
  )
);
```

## prints {"mode":"minify"}: code

```
function f(a,b,c){return 1+-(a*b()*c)}console.log(f({valueOf(){console.log("a");return 2}},function(){console.log("b");return 3},4));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(a,b,c){return 1+-(a*b()*c)}console.log(f({valueOf:()=>(console.log("a"),2)},function(){return console.log("b"),3},4));
```

## prints {"mode":"copy"}: code

```
function f(a, b, c) {
	return 1 + -(a * b() * c);
}
console.log(
	f(
		{
			valueOf() {
				console.log("a");
				return 2;
			}
		},
		function () {
			console.log("b");
			return 3;
		},
		4
	)
);

```
