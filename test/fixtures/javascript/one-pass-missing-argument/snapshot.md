## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] function[12,20] ([21,22] name[22,23] )[23,24] {[25,26] return[28,34] name[35,36] ==/!=/===/!==[37,40] name[41,50] ;[50,51] }[52,53] ([53,54] )[54,55] )[55,56] ;[56,57] name[58,65] .[65,66] name[66,69] ([69,70] function[70,78] ([79,80] name[80,81] ,[81,82] name[83,84] )[84,85] {[86,87] return[89,95] name[96,97] ==/!=/===/!==[98,100] name[101,102] ;[102,103] }[104,105] ([105,106] num[106,107] )[107,108] )[108,109] ;[109,110] name[111,118] .[118,119] name[119,122] ([122,123] function[123,131] ([132,133] name[133,134] ,[134,135] name[136,137] )[137,138] {[139,140] return[142,148] name[149,150] +/-[151,152] name[153,154] ;[154,155] }[156,157] ([157,158] num[158,159] )[159,160] )[160,161] ;[161,162] name[163,170] .[170,171] name[171,174] ([174,175] function[175,183] ([184,185] name[185,186] )[186,187] {[188,189] return[191,197] name[198,207] .[207,208] name[208,214] +/-[215,216] ([217,218] name[218,219] ==/!=/===/!==[220,223] void[224,228] num[229,230] )[230,231] ;[231,232] }[233,234] ([234,235] )[235,236] )[236,237] ;[237,238] end=239
```

## parses: tree

```
Program[0,239] sourceType="module"
  body[0]: ExpressionStatement[0,57]
    expression: CallExpression[0,56]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments: CallExpression[12,55]
        callee: FunctionExpression[12,53]
          params: Identifier[22,23] name="a"
          body: BlockStatement[25,53]
            body: ReturnStatement[28,51]
              argument: BinaryExpression[35,50] operator="==="
                left: Identifier[35,36] name="a"
                right: Identifier[41,50] name="undefined"
  body[1]: ExpressionStatement[58,110]
    expression: CallExpression[58,109]
      callee: MemberExpression[58,69]
        object: Identifier[58,65] name="console"
        property: Identifier[66,69] name="log"
      arguments: CallExpression[70,108]
        callee: FunctionExpression[70,105]
          params[0]: Identifier[80,81] name="a"
          params[1]: Identifier[83,84] name="b"
          body: BlockStatement[86,105]
            body: ReturnStatement[89,103]
              argument: BinaryExpression[96,102] operator="=="
                left: Identifier[96,97] name="a"
                right: Identifier[101,102] name="b"
        arguments: Literal[106,107] value=1 raw="1"
  body[2]: ExpressionStatement[111,162]
    expression: CallExpression[111,161]
      callee: MemberExpression[111,122]
        object: Identifier[111,118] name="console"
        property: Identifier[119,122] name="log"
      arguments: CallExpression[123,160]
        callee: FunctionExpression[123,157]
          params[0]: Identifier[133,134] name="a"
          params[1]: Identifier[136,137] name="b"
          body: BlockStatement[139,157]
            body: ReturnStatement[142,155]
              argument: BinaryExpression[149,154] operator="+"
                left: Identifier[149,150] name="a"
                right: Identifier[153,154] name="b"
        arguments: Literal[158,159] value=1 raw="1"
  body[3]: ExpressionStatement[163,238]
    expression: CallExpression[163,237]
      callee: MemberExpression[163,174]
        object: Identifier[163,170] name="console"
        property: Identifier[171,174] name="log"
      arguments: CallExpression[175,236]
        callee: FunctionExpression[175,234]
          params: Identifier[185,186] name="a"
          body: BlockStatement[188,234]
            body: ReturnStatement[191,232]
              argument: BinaryExpression[198,231] operator="+"
                left: MemberExpression[198,214]
                  object: Identifier[198,207] name="arguments"
                  property: Identifier[208,214] name="length"
                right: BinaryExpression[218,230] operator="==="
                  left: Identifier[218,219] name="a"
                  right: UnaryExpression[224,230] prefix operator="void"
                    argument: Literal[229,230] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
console.log(
  function (a) {
    return a === undefined;
  }()
);
console.log(
  function (a, b) {
    return a == b;
  }(1)
);
console.log(
  function (a, b) {
    return a + b;
  }(1)
);
console.log(
  function (a) {
    return arguments.length + (a === void 0);
  }()
);
```

## prints {"mode":"minify"}: code

```
console.log(function(a){return a===undefined}());console.log(function(a,b){return a==b}(1));console.log(function(a,b){return a+b}(1));console.log(function(a){return arguments.length+(a===void 0)}());
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2},"mangle":{"toplevel":true}}: code

```
console.log(!0),console.log(!1),console.log(function(o){return NaN}()),console.log(function(n){return arguments.length+(n===void 0)}());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
console.log(!0),console.log(!1),console.log(function(b){return NaN}()),console.log(function(a){return arguments.length+(a===void 0)}());
```

## prints {"mode":"minify","compress":{"toplevel":true,"inline":false},"mangle":false}: code

```
console.log(function(a){return!0}()),console.log(function(b){return!1}()),console.log(function(b){return NaN}()),console.log(function(a){return arguments.length+(a===void 0)}());
```

## prints {"mode":"copy"}: code

```
console.log(function (a) {
	return a === undefined;
}());
console.log(function (a, b) {
	return a == b;
}(1));
console.log(function (a, b) {
	return a + b;
}(1));
console.log(function (a) {
	return arguments.length + (a === void 0);
}());

```
