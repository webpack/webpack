## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] name[15,18] )[18,19] {[20,21] name[23,24] :[24,25] {[26,27] try[30,33] {[34,35] name[39,42] ([42,43] string[43,48|44,47]="try" )[48,49] ;[49,50] }[53,54] finally[55,62] {[63,64] ;[68,69] }[72,73] }[75,76] name[78,81] ([81,82] string[82,89|83,88]="after" )[89,90] ;[90,91] }[92,93] name[94,99] ([99,100] name[100,107] .[107,108] name[108,111] )[111,112] ;[112,113] end=114
```

## parses: tree

```
Program[0,114] sourceType="module"
  body[0]: FunctionDeclaration[0,93]
    id: Identifier[9,14] name="tried"
    params: Identifier[15,18] name="log"
    body: BlockStatement[20,93]
      body[0]: LabeledStatement[23,76]
        label: Identifier[23,24] name="L"
        body: BlockStatement[26,76]
          body: TryStatement[30,73]
            block: BlockStatement[34,54]
              body: ExpressionStatement[39,50]
                expression: CallExpression[39,49]
                  callee: Identifier[39,42] name="log"
                  arguments: Literal[43,48] value="try" raw="\"try\""
            finalizer: BlockStatement[63,73]
              body: EmptyStatement[68,69]
      body[1]: ExpressionStatement[78,91]
        expression: CallExpression[78,90]
          callee: Identifier[78,81] name="log"
          arguments: Literal[82,89] value="after" raw="\"after\""
  body[1]: ExpressionStatement[94,113]
    expression: CallExpression[94,112]
      callee: Identifier[94,99] name="tried"
      arguments: MemberExpression[100,111]
        object: Identifier[100,107] name="console"
        property: Identifier[108,111] name="log"
```

## prints {"mode":"beautify"}: code

```
function tried(log) {
  L: {
    try {
      log("try");
    } finally {}
  }
  log("after");
}
tried(console.log);
```

## prints {"mode":"minify"}: code

```
function tried(log){L:{try{log("try")}finally{}}log("after")}tried(console.log);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function tried(l){l("try"),l("after")}tried(console.log);
```

## prints {"mode":"copy"}: code

```
function tried(log) {
	L: {
		try {
			log("try");
		} finally {
			;
		}
	}
	log("after");
}
tried(console.log);

```

## prints {"mode":"minify","compress":{},"mangle":true,"sourceType":"module","module":true}: code

```
!function(l){l("try"),l("after")}(console.log);
```
