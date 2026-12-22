## tokenizes: tokens

```
function[0,8] name[9,16] ([16,17] name[17,22] )[22,23] {[24,25] return[27,33] ([34,35] function[35,43] ([44,45] name[45,50] )[50,51] {[52,53] return[56,62] function[63,71] ([72,73] name[73,78] )[78,79] {[80,81] return[85,91] name[92,97] +/-[98,99] name[100,105] ;[105,106] }[109,110] ;[110,111] }[113,114] )[114,115] ([115,116] name[116,121] )[121,122] ;[122,123] }[124,125] name[126,133] .[133,134] name[134,137] ([137,138] name[138,145] ([145,146] num[146,147] )[147,148] ([148,149] num[149,150] )[150,151] ,[151,152] name[153,160] ([160,161] num[161,162] )[162,163] ([163,164] num[164,165] )[165,166] )[166,167] ;[167,168] end=169
```

## parses: tree

```
Program[0,169] sourceType="module"
  body[0]: FunctionDeclaration[0,125]
    id: Identifier[9,16] name="capture"
    params: Identifier[17,22] name="input"
    body: BlockStatement[24,125]
      body: ReturnStatement[27,123]
        argument: CallExpression[34,122]
          callee: FunctionExpression[35,114]
            params: Identifier[45,50] name="bound"
            body: BlockStatement[52,114]
              body: ReturnStatement[56,111]
                argument: FunctionExpression[63,110]
                  params: Identifier[73,78] name="input"
                  body: BlockStatement[80,110]
                    body: ReturnStatement[85,106]
                      argument: BinaryExpression[92,105] operator="+"
                        left: Identifier[92,97] name="bound"
                        right: Identifier[100,105] name="input"
          arguments: Identifier[116,121] name="input"
  body[1]: ExpressionStatement[126,168]
    expression: CallExpression[126,167]
      callee: MemberExpression[126,137]
        object: Identifier[126,133] name="console"
        property: Identifier[134,137] name="log"
      arguments[0]: CallExpression[138,151]
        callee: CallExpression[138,148]
          callee: Identifier[138,145] name="capture"
          arguments: Literal[146,147] value=7 raw="7"
        arguments: Literal[149,150] value=3 raw="3"
      arguments[1]: CallExpression[153,166]
        callee: CallExpression[153,163]
          callee: Identifier[153,160] name="capture"
          arguments: Literal[161,162] value=2 raw="2"
        arguments: Literal[164,165] value=5 raw="5"
```

## prints {"mode":"beautify"}: code

```
function capture(input) {
  return function (bound) {
    return function (input) {
      return bound + input;
    };
  }(input);
}
console.log(capture(7)(3), capture(2)(5));
```

## prints {"mode":"minify"}: code

```
function capture(input){return function(bound){return function(input){return bound+input}}(input)}console.log(capture(7)(3),capture(2)(5));
```

## prints {"mode":"minify","compress":{},"mangle":{},"sourceType":"script"}: code

```
function capture(n){return function(n){return function(u){return n+u}}(n)}console.log(capture(7)(3),capture(2)(5));
```

## prints {"mode":"copy"}: code

```
function capture(input) {
	return (function (bound) {
		return function (input) {
			return bound + input;
		};
	})(input);
}
console.log(capture(7)(3), capture(2)(5));

```
