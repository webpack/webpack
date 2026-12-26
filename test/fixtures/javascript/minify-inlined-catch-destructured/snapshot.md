## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,22] )[22,23] {[24,25] ([27,28] function[28,36] ([37,38] )[38,39] {[40,41] try[44,47] {[48,49] throw[53,58] [[59,60] num[60,61] ,[61,62] num[63,64] ][64,65] ;[65,66] }[69,70] catch[71,76] ([77,78] [[78,79] name[79,84] ,[84,85] name[86,92] ][92,93] )[93,94] {[95,96] name[100,107] .[107,108] name[108,111] ([111,112] name[112,117] ,[117,118] name[119,125] )[125,126] ;[126,127] }[130,131] }[133,134] )[134,135] ([135,136] )[136,137] ;[137,138] }[139,140] name[141,147] ([147,148] )[148,149] ;[149,150] end=151
```

## parses: tree

```
Program[0,151] sourceType="module"
  body[0]: FunctionDeclaration[0,140]
    id: Identifier[9,15] name="report"
    params: Identifier[16,22] name="unused"
    body: BlockStatement[24,140]
      body: ExpressionStatement[27,138]
        expression: CallExpression[27,137]
          callee: FunctionExpression[28,134]
            body: BlockStatement[40,134]
              body: TryStatement[44,131]
                block: BlockStatement[48,70]
                  body: ThrowStatement[53,66]
                    argument: ArrayExpression[59,65]
                      elements[0]: Literal[60,61] value=1 raw="1"
                      elements[1]: Literal[63,64] value=2 raw="2"
                handler: CatchClause[71,131]
                  param: ArrayPattern[78,93]
                    elements[0]: Identifier[79,84] name="first"
                    elements[1]: Identifier[86,92] name="second"
                  body: BlockStatement[95,131]
                    body: ExpressionStatement[100,127]
                      expression: CallExpression[100,126]
                        callee: MemberExpression[100,111]
                          object: Identifier[100,107] name="console"
                          property: Identifier[108,111] name="log"
                        arguments[0]: Identifier[112,117] name="first"
                        arguments[1]: Identifier[119,125] name="second"
  body[1]: ExpressionStatement[141,150]
    expression: CallExpression[141,149]
      callee: Identifier[141,147] name="report"
```

## prints {"mode":"beautify"}: code

```
function report(unused) {
  (
    function () {
      try {
        throw [1, 2];
      } catch ([first, second]) {
        console.log(first, second);
      }
    }
  )();
}
report();
```

## prints {"mode":"minify"}: code

```
function report(unused){(function(){try{throw[1,2]}catch([first,second]){console.log(first,second)}})()}report();
```

## prints {"mode":"minify","compress":{"passes":1},"module":false,"mangle":true}: code

```
function report(o){try{throw[1,2]}catch([o,t]){console.log(o,t)}}report();
```

## prints {"mode":"copy"}: code

```
function report(unused) {
	(function () {
		try {
			throw [1, 2];
		} catch ([first, second]) {
			console.log(first, second);
		}
	})();
}
report();

```
