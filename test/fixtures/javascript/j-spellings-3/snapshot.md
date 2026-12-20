## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] name[16,23] .[23,24] name[24,27] ([27,28] num[28,29] )[29,30] ;[30,31] }[32,33] )[33,34] ([34,35] )[35,36] ;[36,37] ([38,39] function[39,47] ([48,49] name[49,50] )[50,51] {[52,53] var[55,58] name[59,60] =[61,62] name[63,64] ;[64,65] name[67,74] .[74,75] name[75,78] ([78,79] name[79,80] )[80,81] ;[81,82] }[83,84] )[84,85] ([85,86] num[86,87] )[87,88] ;[88,89] ([90,91] function[91,99] ([100,101] )[101,102] {[103,104] if[106,108] ([109,110] name[110,117] )[117,118] name[119,126] .[126,127] name[127,130] ([130,131] num[131,132] )[132,133] ;[133,134] }[135,136] )[136,137] ([137,138] )[138,139] ;[139,140] ([141,142] function[142,150] ([151,152] )[152,153] {[154,155] name[157,164] .[164,165] name[165,168] ([168,169] num[169,170] )[170,171] ;[171,172] name[174,181] .[181,182] name[182,185] ([185,186] num[186,187] )[187,188] ;[188,189] }[190,191] )[191,192] ([192,193] )[193,194] ;[194,195] name[196,203] .[203,204] name[204,207] ([207,208] num[208,209] )[209,210] ;[210,211] end=212
```

## parses: tree

```
Program[0,212] sourceType="module"
  body[0]: ExpressionStatement[0,37]
    expression: CallExpression[0,36]
      callee: FunctionExpression[1,33]
        body: BlockStatement[13,33]
          body: ExpressionStatement[16,31]
            expression: CallExpression[16,30]
              callee: MemberExpression[16,27]
                object: Identifier[16,23] name="console"
                property: Identifier[24,27] name="log"
              arguments: Literal[28,29] value=1 raw="1"
  body[1]: ExpressionStatement[38,89]
    expression: CallExpression[38,88]
      callee: FunctionExpression[39,84]
        params: Identifier[49,50] name="b"
        body: BlockStatement[52,84]
          body[0]: VariableDeclaration[55,65] kind="var"
            declarations: VariableDeclarator[59,64]
              id: Identifier[59,60] name="c"
              init: Identifier[63,64] name="b"
          body[1]: ExpressionStatement[67,82]
            expression: CallExpression[67,81]
              callee: MemberExpression[67,78]
                object: Identifier[67,74] name="console"
                property: Identifier[75,78] name="log"
              arguments: Identifier[79,80] name="c"
      arguments: Literal[86,87] value=2 raw="2"
  body[2]: ExpressionStatement[90,140]
    expression: CallExpression[90,139]
      callee: FunctionExpression[91,136]
        body: BlockStatement[103,136]
          body: IfStatement[106,134]
            test: Identifier[110,117] name="console"
            consequent: ExpressionStatement[119,134]
              expression: CallExpression[119,133]
                callee: MemberExpression[119,130]
                  object: Identifier[119,126] name="console"
                  property: Identifier[127,130] name="log"
                arguments: Literal[131,132] value=3 raw="3"
  body[3]: ExpressionStatement[141,195]
    expression: CallExpression[141,194]
      callee: FunctionExpression[142,191]
        body: BlockStatement[154,191]
          body[0]: ExpressionStatement[157,172]
            expression: CallExpression[157,171]
              callee: MemberExpression[157,168]
                object: Identifier[157,164] name="console"
                property: Identifier[165,168] name="log"
              arguments: Literal[169,170] value=4 raw="4"
          body[1]: ExpressionStatement[174,189]
            expression: CallExpression[174,188]
              callee: MemberExpression[174,185]
                object: Identifier[174,181] name="console"
                property: Identifier[182,185] name="log"
              arguments: Literal[186,187] value=5 raw="5"
  body[4]: ExpressionStatement[196,211]
    expression: CallExpression[196,210]
      callee: MemberExpression[196,207]
        object: Identifier[196,203] name="console"
        property: Identifier[204,207] name="log"
      arguments: Literal[208,209] value=6 raw="6"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    console.log(1);
  }
)();
(
  function (b) {
    var c = b;
    console.log(c);
  }
)(2);
(
  function () {
    if (console) console.log(3);
  }
)();
(
  function () {
    console.log(4);
    console.log(5);
  }
)();
console.log(6);
```

## prints {"mode":"minify"}: code

```
(function(){console.log(1)})();(function(b){var c=b;console.log(c)})(2);(function(){if(console)console.log(3)})();(function(){console.log(4);console.log(5)})();console.log(6);
```

## prints {"mode":"minify","compress":{"toplevel":true}}: code

```
console.log(1),console.log(2),console&&console.log(3),console.log(4),console.log(5),console.log(6);
```

## prints {"mode":"copy"}: code

```
(function () {
	console.log(1);
})();
(function (b) {
	var c = b;
	console.log(c);
})(2);
(function () {
	if (console) console.log(3);
})();
(function () {
	console.log(4);
	console.log(5);
})();
console.log(6);

```
