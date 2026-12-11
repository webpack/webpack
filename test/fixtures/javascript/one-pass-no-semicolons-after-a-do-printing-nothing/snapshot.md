## tokenizes: tokens

```
[[0,1] num[1,2] ,[2,3] num[4,5] ][5,6] .[6,7] name[7,14] ([14,15] function[15,23] ([24,25] name[25,26] )[26,27] {[28,29] var[31,34] name[35,36] =[37,38] name[39,40] +/-[41,42] num[43,44] ;[44,45] do[47,49] {[50,51] break[54,59] ;[59,60] }[62,63] while[64,69] ([70,71] name[71,72] )[72,73] ;[73,74] [[76,77] name[77,78] ,[78,79] name[80,81] ][81,82] .[82,83] name[83,90] ([90,91] function[91,99] ([100,101] name[101,102] )[102,103] {[104,105] name[108,115] .[115,116] name[116,119] ([119,120] name[120,121] )[121,122] ;[122,123] }[125,126] )[126,127] ;[127,128] }[129,130] )[130,131] ;[131,132] end=133
```

## parses: tree

```
Program[0,133] sourceType="module"
  body: ExpressionStatement[0,132]
    expression: CallExpression[0,131]
      callee: MemberExpression[0,14]
        object: ArrayExpression[0,6]
          elements[0]: Literal[1,2] value=5 raw="5"
          elements[1]: Literal[4,5] value=6 raw="6"
        property: Identifier[7,14] name="forEach"
      arguments: FunctionExpression[15,130]
        params: Identifier[25,26] name="n"
        body: BlockStatement[28,130]
          body[0]: VariableDeclaration[31,45] kind="var"
            declarations: VariableDeclarator[35,44]
              id: Identifier[35,36] name="b"
              init: BinaryExpression[39,44] operator="+"
                left: Identifier[39,40] name="n"
                right: Literal[43,44] value=1 raw="1"
          body[1]: DoWhileStatement[47,74]
            body: BlockStatement[50,63]
              body: BreakStatement[54,60]
            test: Identifier[71,72] name="b"
          body[2]: ExpressionStatement[76,128]
            expression: CallExpression[76,127]
              callee: MemberExpression[76,90]
                object: ArrayExpression[76,82]
                  elements[0]: Identifier[77,78] name="b"
                  elements[1]: Identifier[80,81] name="n"
                property: Identifier[83,90] name="forEach"
              arguments: FunctionExpression[91,126]
                params: Identifier[101,102] name="v"
                body: BlockStatement[104,126]
                  body: ExpressionStatement[108,123]
                    expression: CallExpression[108,122]
                      callee: MemberExpression[108,119]
                        object: Identifier[108,115] name="console"
                        property: Identifier[116,119] name="log"
                      arguments: Identifier[120,121] name="v"
```

## prints {"mode":"beautify"}: code

```
[5, 6].forEach(
  function(n) {
    var b = n + 1;
    do {
      break;
    } while (b);
    [b, n].forEach(
      function(v) {
        console.log(v);
      }
    );
  }
);
```

## prints {"mode":"minify"}: code

```
[5,6].forEach(function(n){var b=n+1;do{break}while(b);[b,n].forEach(function(v){console.log(v)})});
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"semicolons":false}}: code

```
[5,6].forEach(function(n){var b=n+1
;[b,n].forEach(function(v){console.log(v)})})

```

## prints {"mode":"copy"}: code

```
[5, 6].forEach(function (n) {
	var b = n + 1;
	do {
		break;
	} while (b);
	[b, n].forEach(function (v) {
		console.log(v);
	});
});

```
