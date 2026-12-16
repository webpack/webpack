## tokenizes: tokens

```
!/~[0,1] function[1,9] ([10,11] )[11,12] {[13,14] try[16,19] {[20,21] name[24,31] .[31,32] name[32,35] ([35,36] name[36,43] )[43,44] ;[44,45] }[47,48] catch[49,54] ([55,56] name[56,61] )[61,62] {[63,64] name[67,74] .[74,75] name[75,78] ([78,79] string[79,87|80,86]="caught" ,[87,88] name[89,94] .[94,95] name[95,99] )[99,100] ;[100,101] }[103,104] }[105,106] ([106,107] )[107,108] ;[108,109] end=110
```

## parses: tree

```
Program[0,110] sourceType="module"
  body: ExpressionStatement[0,109]
    expression: UnaryExpression[0,108] prefix operator="!"
      argument: CallExpression[1,108]
        callee: FunctionExpression[1,106]
          body: BlockStatement[13,106]
            body: TryStatement[16,104]
              block: BlockStatement[20,48]
                body: ExpressionStatement[24,45]
                  expression: CallExpression[24,44]
                    callee: MemberExpression[24,35]
                      object: Identifier[24,31] name="console"
                      property: Identifier[32,35] name="log"
                    arguments: Identifier[36,43] name="missing"
              handler: CatchClause[49,104]
                param: Identifier[56,61] name="error"
                body: BlockStatement[63,104]
                  body: ExpressionStatement[67,101]
                    expression: CallExpression[67,100]
                      callee: MemberExpression[67,78]
                        object: Identifier[67,74] name="console"
                        property: Identifier[75,78] name="log"
                      arguments[0]: Literal[79,87] value="caught" raw="\"caught\""
                      arguments[1]: MemberExpression[89,99]
                        object: Identifier[89,94] name="error"
                        property: Identifier[95,99] name="name"
```

## prints {"mode":"beautify"}: code

```
!function () {
  try {
    console.log(missing);
  } catch (error) {
    console.log("caught", error.name);
  }
}();
```

## prints {"mode":"minify"}: code

```
!function(){try{console.log(missing)}catch(error){console.log("caught",error.name)}}();
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
try{console.log(missing)}catch(error){console.log("caught",error.name)}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
try{console.log(missing)}catch(error){console.log("caught",error.name)}
```

## prints {"mode":"copy"}: code

```
!function () {
	try {
		console.log(missing);
	} catch (error) {
		console.log("caught", error.name);
	}
}();

```
