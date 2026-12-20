## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] name[11,12] )[12,13] {[14,15] ([17,18] ([18,19] )[19,20] =>[21,23] {[24,25] name[28,29] =[30,31] num[32,33] ;[33,34] }[36,37] )[37,38] ([38,39] )[39,40] ;[40,41] name[43,50] .[50,51] name[51,54] ([54,55] name[55,64] .[64,65] name[65,71] ,[71,72] name[73,74] )[74,75] ;[75,76] }[77,78] )[78,79] ([79,80] num[80,81] )[81,82] ;[82,83] end=84
```

## parses: tree

```
Program[0,84] sourceType="module"
  body: ExpressionStatement[0,83]
    expression: CallExpression[0,82]
      callee: FunctionExpression[1,78]
        params: Identifier[11,12] name="b"
        body: BlockStatement[14,78]
          body[0]: ExpressionStatement[17,41]
            expression: CallExpression[17,40]
              callee: ArrowFunctionExpression[18,37]
                body: BlockStatement[24,37]
                  body: ExpressionStatement[28,34]
                    expression: AssignmentExpression[28,33] operator="="
                      left: Identifier[28,29] name="b"
                      right: Literal[32,33] value=2 raw="2"
          body[1]: ExpressionStatement[43,76]
            expression: CallExpression[43,75]
              callee: MemberExpression[43,54]
                object: Identifier[43,50] name="console"
                property: Identifier[51,54] name="log"
              arguments[0]: MemberExpression[55,71]
                object: Identifier[55,64] name="arguments"
                property: Identifier[65,71] name="length"
              arguments[1]: Identifier[73,74] name="b"
      arguments: Literal[80,81] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
(
  function (b) {
    (
      () => {
        b = 2;
      }
    )();
    console.log(arguments.length, b);
  }
)(1);
```

## prints {"mode":"minify"}: code

```
(function(b){(()=>{b=2})();console.log(arguments.length,b)})(1);
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":true}: code

```
!function(b){b=2,console.log(arguments.length,b)}(1);
```

## prints {"mode":"copy"}: code

```
(function (b) {
	(() => {
		b = 2;
	})();
	console.log(arguments.length, b);
})(1);

```
