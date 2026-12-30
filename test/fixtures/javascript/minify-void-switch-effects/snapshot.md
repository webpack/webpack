## tokenizes: tokens

```
const[0,5] name[6,12] =[13,14] ([15,16] function[16,24] ([25,26] )[26,27] {[28,29] switch[31,37] ([38,39] ([39,40] name[40,47] .[47,48] name[48,51] ([51,52] string[52,58|53,57]="test" )[58,59] ,[59,60] num[61,62] )[62,63] )[63,64] {[65,66] case[69,73] num[74,75] :[75,76] name[80,87] .[87,88] name[88,91] ([91,92] string[92,99|93,98]="first" )[99,100] ;[100,101] name[105,112] .[112,113] name[113,116] ([116,117] string[117,125|118,124]="second" )[125,126] ;[126,127] }[129,130] }[131,132] )[132,133] ([133,134] )[134,135] ;[135,136] const[137,142] name[143,151] =[152,153] ([154,155] function[155,163] ([164,165] )[165,166] {[167,168] switch[170,176] ([177,178] num[178,179] )[179,180] {[181,182] case[185,189] num[190,191] :[191,192] name[196,203] .[203,204] name[204,207] ([207,208] this[208,212] ==/!=/===/!==[213,216] name[217,226] )[226,227] ;[227,228] }[230,231] }[232,233] )[233,234] ([234,235] )[235,236] ;[236,237] name[238,245] .[245,246] name[246,249] ([249,250] name[250,256] ,[256,257] name[258,266] )[266,267] ;[267,268] end=269
```

## parses: tree

```
Program[0,269] sourceType="module"
  body[0]: VariableDeclaration[0,136] kind="const"
    declarations: VariableDeclarator[6,135]
      id: Identifier[6,12] name="result"
      init: CallExpression[15,135]
        callee: FunctionExpression[16,132]
          body: BlockStatement[28,132]
            body: SwitchStatement[31,130]
              discriminant: SequenceExpression[40,62]
                expressions[0]: CallExpression[40,59]
                  callee: MemberExpression[40,51]
                    object: Identifier[40,47] name="console"
                    property: Identifier[48,51] name="log"
                  arguments: Literal[52,58] value="test" raw="\"test\""
                expressions[1]: Literal[61,62] value=1 raw="1"
              cases: SwitchCase[69,127]
                test: Literal[74,75] value=1 raw="1"
                consequent[0]: ExpressionStatement[80,101]
                  expression: CallExpression[80,100]
                    callee: MemberExpression[80,91]
                      object: Identifier[80,87] name="console"
                      property: Identifier[88,91] name="log"
                    arguments: Literal[92,99] value="first" raw="\"first\""
                consequent[1]: ExpressionStatement[105,127]
                  expression: CallExpression[105,126]
                    callee: MemberExpression[105,116]
                      object: Identifier[105,112] name="console"
                      property: Identifier[113,116] name="log"
                    arguments: Literal[117,125] value="second" raw="\"second\""
  body[1]: VariableDeclaration[137,237] kind="const"
    declarations: VariableDeclarator[143,236]
      id: Identifier[143,151] name="receiver"
      init: CallExpression[154,236]
        callee: FunctionExpression[155,233]
          body: BlockStatement[167,233]
            body: SwitchStatement[170,231]
              discriminant: Literal[178,179] value=1 raw="1"
              cases: SwitchCase[185,228]
                test: Literal[190,191] value=1 raw="1"
                consequent: ExpressionStatement[196,228]
                  expression: CallExpression[196,227]
                    callee: MemberExpression[196,207]
                      object: Identifier[196,203] name="console"
                      property: Identifier[204,207] name="log"
                    arguments: BinaryExpression[208,226] operator="==="
                      left: ThisExpression[208,212]
                      right: Identifier[217,226] name="undefined"
  body[2]: ExpressionStatement[238,268]
    expression: CallExpression[238,267]
      callee: MemberExpression[238,249]
        object: Identifier[238,245] name="console"
        property: Identifier[246,249] name="log"
      arguments[0]: Identifier[250,256] name="result"
      arguments[1]: Identifier[258,266] name="receiver"
```

## prints {"mode":"beautify"}: code

```
const result =
  function () {
    switch (console.log("test"), 1) {
      case 1:
        console.log("first");
        console.log("second");
    }
  }();
const receiver =
  function () {
    switch (1) {
      case 1:
        console.log(this === undefined);
    }
  }();
console.log(result, receiver);
```

## prints {"mode":"minify"}: code

```
const result=function(){switch(console.log("test"),1){case 1:console.log("first");console.log("second")}}();const receiver=function(){switch(1){case 1:console.log(this===undefined)}}();console.log(result,receiver);
```

## prints {"mode":"minify","compress":{"passes":1},"module":false,"mangle":true}: code

```
const result=void(console.log("test"),console.log("first"),console.log("second")),receiver=function(){console.log(this===void 0)}();console.log(result,receiver);
```

## prints {"mode":"copy"}: code

```
const result = (function () {
	switch ((console.log("test"), 1)) {
		case 1:
			console.log("first");
			console.log("second");
	}
})();
const receiver = (function () {
	switch (1) {
		case 1:
			console.log(this === undefined);
	}
})();
console.log(result, receiver);

```
