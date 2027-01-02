## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] name[11,14] )[14,15] {[16,17] name[19,22] .[22,23] name[23,26] =[27,28] name[29,32] ;[32,33] var[35,38] name[39,44] =[45,46] num[47,48] ;[48,49] function[51,59] name[60,68] ([68,69] name[69,74] )[74,75] {[76,77] return[80,86] name[87,92] *[93,94] name[95,100] ;[100,101] }[103,104] function[106,114] name[115,118] ([118,119] name[119,124] )[124,125] {[126,127] return[130,136] name[137,145] ([145,146] name[146,151] )[151,152] +/-[153,154] num[155,156] ;[156,157] }[159,160] name[162,169] .[169,170] name[170,173] ([173,174] name[174,177] .[177,178] name[178,181] ([181,182] num[182,183] )[183,184] )[184,185] ;[185,186] }[187,188] )[188,189] ([189,190] {[190,191] }[191,192] )[192,193] ;[193,194] end=195
```

## parses: tree

```
Program[0,195] sourceType="module"
  body: ExpressionStatement[0,194]
    expression: CallExpression[0,193]
      callee: FunctionExpression[1,188]
        params: Identifier[11,14] name="api"
        body: BlockStatement[16,188]
          body[0]: ExpressionStatement[19,33]
            expression: AssignmentExpression[19,32] operator="="
              left: MemberExpression[19,26]
                object: Identifier[19,22] name="api"
                property: Identifier[23,26] name="run"
              right: Identifier[29,32] name="run"
          body[1]: VariableDeclaration[35,49] kind="var"
            declarations: VariableDeclarator[39,48]
              id: Identifier[39,44] name="scale"
              init: Literal[47,48] value=3 raw="3"
          body[2]: FunctionDeclaration[51,104]
            id: Identifier[60,68] name="multiply"
            params: Identifier[69,74] name="value"
            body: BlockStatement[76,104]
              body: ReturnStatement[80,101]
                argument: BinaryExpression[87,100] operator="*"
                  left: Identifier[87,92] name="value"
                  right: Identifier[95,100] name="scale"
          body[3]: FunctionDeclaration[106,160]
            id: Identifier[115,118] name="run"
            params: Identifier[119,124] name="value"
            body: BlockStatement[126,160]
              body: ReturnStatement[130,157]
                argument: BinaryExpression[137,156] operator="+"
                  left: CallExpression[137,152]
                    callee: Identifier[137,145] name="multiply"
                    arguments: Identifier[146,151] name="value"
                  right: Literal[155,156] value=1 raw="1"
          body[4]: ExpressionStatement[162,186]
            expression: CallExpression[162,185]
              callee: MemberExpression[162,173]
                object: Identifier[162,169] name="console"
                property: Identifier[170,173] name="log"
              arguments: CallExpression[174,184]
                callee: MemberExpression[174,181]
                  object: Identifier[174,177] name="api"
                  property: Identifier[178,181] name="run"
                arguments: Literal[182,183] value=4 raw="4"
      arguments: ObjectExpression[190,192]
```

## prints {"mode":"beautify"}: code

```
(
  function (api) {
    api.run = run;
    var scale = 3;
    function multiply(value) {
      return value * scale;
    }
    function run(value) {
      return multiply(value) + 1;
    }
    console.log(api.run(4));
  }
)({});
```

## prints {"mode":"minify"}: code

```
(function(api){api.run=run;var scale=3;function multiply(value){return value*scale}function run(value){return multiply(value)+1}console.log(api.run(4))})({});
```

## prints {"mode":"minify","compress":{},"mangle":{},"sourceType":"script"}: code

```
!function(u){u.run=function(u){return u*3+1},console.log(u.run(4))}({});
```

## prints {"mode":"copy"}: code

```
(function (api) {
	api.run = run;
	var scale = 3;
	function multiply(value) {
		return value * scale;
	}
	function run(value) {
		return multiply(value) + 1;
	}
	console.log(api.run(4));
})({});

```
