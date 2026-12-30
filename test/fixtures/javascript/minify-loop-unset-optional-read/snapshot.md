## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] )[13,14] {[15,16] for[18,21] ([22,23] var[23,26] name[27,31] ;[31,32] ;[33,34] )[35,36] {[37,38] name[41,48] .[48,49] name[49,52] ([52,53] name[53,57] ?.[57,59] ([59,60] name[60,67] .[67,68] name[68,71] ([71,72] string[72,81|73,80]="skipped" )[81,82] )[82,83] )[83,84] ;[84,85] break[88,93] ;[93,94] }[96,97] }[98,99] name[100,103] ([103,104] )[104,105] ;[105,106] end=107
```

## parses: tree

```
Program[0,107] sourceType="module"
  body[0]: FunctionDeclaration[0,99]
    id: Identifier[9,12] name="run"
    body: BlockStatement[15,99]
      body: ForStatement[18,97]
        init: VariableDeclaration[23,31] kind="var"
          declarations: VariableDeclarator[27,31]
            id: Identifier[27,31] name="hook"
        body: BlockStatement[37,97]
          body[0]: ExpressionStatement[41,85]
            expression: CallExpression[41,84]
              callee: MemberExpression[41,52]
                object: Identifier[41,48] name="console"
                property: Identifier[49,52] name="log"
              arguments: ChainExpression[53,83]
                expression: CallExpression[53,83] optional
                  callee: Identifier[53,57] name="hook"
                  arguments: CallExpression[60,82]
                    callee: MemberExpression[60,71]
                      object: Identifier[60,67] name="console"
                      property: Identifier[68,71] name="log"
                    arguments: Literal[72,81] value="skipped" raw="\"skipped\""
          body[1]: BreakStatement[88,94]
  body[1]: ExpressionStatement[100,106]
    expression: CallExpression[100,105]
      callee: Identifier[100,103] name="run"
```

## prints {"mode":"beautify"}: code

```
function run() {
  for (var hook; ;) {
    console.log(hook?.(console.log("skipped")));
    break;
  }
}
run();
```

## prints {"mode":"minify"}: code

```
function run(){for(var hook;;){console.log(hook?.(console.log("skipped")));break}}run();
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true}: code

```
for(;;){console.log(void 0);break}
```

## prints {"mode":"copy"}: code

```
function run() {
	for (var hook; ; ) {
		console.log(hook?.(console.log("skipped")));
		break;
	}
}
run();

```
