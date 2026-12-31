## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,19] )[19,20] {[21,22] return[24,30] name[31,36] ;[36,37] }[38,39] new[40,43] ([44,45] function[45,53] ([54,55] )[55,56] {[57,58] comment[60,73|62,71|60,62]/* name[74,78] ([78,79] new[82,85] ([86,87] function[87,95] ([96,97] )[97,98] {[99,100] name[104,111] .[111,112] name[112,115] ([115,116] string[116,123|117,122]="inner" )[123,124] ;[124,125] }[128,129] )[129,130] ([130,131] )[131,132] )[134,135] ;[135,136] }[137,138] )[138,139] ([139,140] )[140,141] ;[141,142] ([143,144] {[144,145] name[146,152] :[152,153] name[154,158] }[159,160] )[160,161] ;[161,162] end=163
```

## parses: tree

```
Program[0,163] sourceType="module"
  body[0]: FunctionDeclaration[0,39]
    id: Identifier[9,13] name="same"
    params: Identifier[14,19] name="value"
    body: BlockStatement[21,39]
      body: ReturnStatement[24,37]
        argument: Identifier[31,36] name="value"
  body[1]: ExpressionStatement[40,142]
    expression: NewExpression[40,141]
      callee: FunctionExpression[45,138]
        body: BlockStatement[57,138]
          body: ExpressionStatement[74,136]
            expression: CallExpression[74,135]
              callee: Identifier[74,78] name="same"
              arguments: NewExpression[82,132]
                callee: FunctionExpression[87,129]
                  body: BlockStatement[99,129]
                    body: ExpressionStatement[104,125]
                      expression: CallExpression[104,124]
                        callee: MemberExpression[104,115]
                          object: Identifier[104,111] name="console"
                          property: Identifier[112,115] name="log"
                        arguments: Literal[116,123] value="inner" raw="\"inner\""
  body[2]: ExpressionStatement[143,162]
    expression: ObjectExpression[144,160]
      properties: Property[146,158] kind="init"
        key: Identifier[146,152] name="length"
        value: Identifier[154,158] name="same"
```

## prints {"mode":"beautify"}: code

```
function same(value) {
  return value;
}
new function () {
  same(
    new function () {
      console.log("inner");
    }()
  );
}();
({ length: same });
```

## prints {"mode":"minify"}: code

```
function same(value){return value}new function(){same(new function(){console.log("inner")})};({length:same});
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true}: code

```
new function(){new function(){console.log("inner")}};
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
new function(){new function(){console.log("inner")}};
```

## prints {"mode":"copy"}: code

```
function same(value) {
	return value;
}
new (function () {
	/*#__PURE__*/ same(
		new (function () {
			console.log("inner");
		})()
	);
})();
({ length: same });

```
