## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] )[15,16] {[17,18] name[20,26] ([26,27] )[27,28] ;[28,29] var[31,34] name[35,36] ;[36,37] function[39,47] name[48,54] ([54,55] )[55,56] {[57,58] name[61,68] .[68,69] name[69,72] ([72,73] name[73,74] )[74,75] ;[75,76] }[78,79] name[81,87] ([87,88] name[88,89] =[90,91] num[92,93] )[93,94] ;[94,95] }[96,97] function[98,106] name[107,112] ([112,113] name[113,114] )[114,115] {[116,117] var[119,122] name[123,124] ;[124,125] function[127,135] name[136,142] ([142,143] )[143,144] {[145,146] name[149,156] .[156,157] name[157,160] ([160,161] name[161,162] ,[162,163] name[164,165] )[165,166] ;[166,167] }[169,170] name[172,178] ([178,179] name[179,180] =[181,182] num[183,184] )[184,185] ;[185,186] }[187,188] name[189,194] ([194,195] )[195,196] ;[196,197] name[198,203] ([203,204] num[204,205] )[205,206] ;[206,207] end=208
```

## parses: tree

```
Program[0,208] sourceType="module"
  body[0]: FunctionDeclaration[0,97]
    id: Identifier[9,14] name="early"
    body: BlockStatement[17,97]
      body[0]: ExpressionStatement[20,29]
        expression: CallExpression[20,28]
          callee: Identifier[20,26] name="helper"
      body[1]: VariableDeclaration[31,37] kind="var"
        declarations: VariableDeclarator[35,36]
          id: Identifier[35,36] name="a"
      body[2]: FunctionDeclaration[39,79]
        id: Identifier[48,54] name="helper"
        body: BlockStatement[57,79]
          body: ExpressionStatement[61,76]
            expression: CallExpression[61,75]
              callee: MemberExpression[61,72]
                object: Identifier[61,68] name="console"
                property: Identifier[69,72] name="log"
              arguments: Identifier[73,74] name="a"
      body[3]: ExpressionStatement[81,95]
        expression: CallExpression[81,94]
          callee: Identifier[81,87] name="helper"
          arguments: AssignmentExpression[88,93] operator="="
            left: Identifier[88,89] name="a"
            right: Literal[92,93] value=1 raw="1"
  body[1]: FunctionDeclaration[98,188]
    id: Identifier[107,112] name="other"
    params: Identifier[113,114] name="b"
    body: BlockStatement[116,188]
      body[0]: VariableDeclaration[119,125] kind="var"
        declarations: VariableDeclarator[123,124]
          id: Identifier[123,124] name="a"
      body[1]: FunctionDeclaration[127,170]
        id: Identifier[136,142] name="helper"
        body: BlockStatement[145,170]
          body: ExpressionStatement[149,167]
            expression: CallExpression[149,166]
              callee: MemberExpression[149,160]
                object: Identifier[149,156] name="console"
                property: Identifier[157,160] name="log"
              arguments[0]: Identifier[161,162] name="a"
              arguments[1]: Identifier[164,165] name="b"
      body[2]: ExpressionStatement[172,186]
        expression: CallExpression[172,185]
          callee: Identifier[172,178] name="helper"
          arguments: AssignmentExpression[179,184] operator="="
            left: Identifier[179,180] name="b"
            right: Literal[183,184] value=1 raw="1"
  body[2]: ExpressionStatement[189,197]
    expression: CallExpression[189,196]
      callee: Identifier[189,194] name="early"
  body[3]: ExpressionStatement[198,207]
    expression: CallExpression[198,206]
      callee: Identifier[198,203] name="other"
      arguments: Literal[204,205] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function early() {
  helper();
  var a;
  function helper() {
    console.log(a);
  }
  helper(a = 1);
}
function other(b) {
  var a;
  function helper() {
    console.log(a, b);
  }
  helper(b = 1);
}
early();
other(2);
```

## prints {"mode":"minify"}: code

```
function early(){helper();var a;function helper(){console.log(a)}helper(a=1)}function other(b){var a;function helper(){console.log(a,b)}helper(b=1)}early();other(2);
```

## prints {"mode":"minify","compress":true,"mangle":false,"module":false}: code

```
function early(){helper();var a;function helper(){console.log(a)}helper(a=1)}function other(b){b=1,console.log(void 0,b)}early(),other(2);
```

## prints {"mode":"copy"}: code

```
function early() {
	helper();
	var a;
	function helper() {
		console.log(a);
	}
	helper(a = 1);
}
function other(b) {
	var a;
	function helper() {
		console.log(a, b);
	}
	helper(b = 1);
}
early();
other(2);

```
