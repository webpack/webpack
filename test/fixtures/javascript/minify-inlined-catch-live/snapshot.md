## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,21] )[21,22] {[23,24] ([26,27] function[27,35] ([36,37] )[37,38] {[39,40] try[43,46] {[47,48] throw[52,57] num[58,59] ;[59,60] }[63,64] catch[65,70] ([71,72] name[72,77] )[77,78] {[79,80] name[84,91] .[91,92] name[92,95] ([95,96] name[96,101] ,[101,102] name[103,108] )[108,109] ;[109,110] }[113,114] }[116,117] )[117,118] ([118,119] )[119,120] ;[120,121] }[122,123] name[124,130] ([130,131] num[131,133] )[133,134] ;[134,135] end=136
```

## parses: tree

```
Program[0,136] sourceType="module"
  body[0]: FunctionDeclaration[0,123]
    id: Identifier[9,15] name="report"
    params: Identifier[16,21] name="value"
    body: BlockStatement[23,123]
      body: ExpressionStatement[26,121]
        expression: CallExpression[26,120]
          callee: FunctionExpression[27,117]
            body: BlockStatement[39,117]
              body: TryStatement[43,114]
                block: BlockStatement[47,64]
                  body: ThrowStatement[52,60]
                    argument: Literal[58,59] value=1 raw="1"
                handler: CatchClause[65,114]
                  param: Identifier[72,77] name="error"
                  body: BlockStatement[79,114]
                    body: ExpressionStatement[84,110]
                      expression: CallExpression[84,109]
                        callee: MemberExpression[84,95]
                          object: Identifier[84,91] name="console"
                          property: Identifier[92,95] name="log"
                        arguments[0]: Identifier[96,101] name="error"
                        arguments[1]: Identifier[103,108] name="value"
  body[1]: ExpressionStatement[124,135]
    expression: CallExpression[124,134]
      callee: Identifier[124,130] name="report"
      arguments: Literal[131,133] value=42 raw="42"
```

## prints {"mode":"beautify"}: code

```
function report(value) {
  (
    function () {
      try {
        throw 1;
      } catch (error) {
        console.log(error, value);
      }
    }
  )();
}
report(42);
```

## prints {"mode":"minify"}: code

```
function report(value){(function(){try{throw 1}catch(error){console.log(error,value)}})()}report(42);
```

## prints {"mode":"minify","compress":{"passes":1},"module":false,"mangle":true}: code

```
function report(r){try{throw 1}catch(o){console.log(o,r)}}report(42);
```

## prints {"mode":"copy"}: code

```
function report(value) {
	(function () {
		try {
			throw 1;
		} catch (error) {
			console.log(error, value);
		}
	})();
}
report(42);

```
