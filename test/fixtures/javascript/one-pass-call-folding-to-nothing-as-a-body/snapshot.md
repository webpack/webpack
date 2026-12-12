## tokenizes: tokens

```
comment[0,78|2,78|0,2]// function[79,87] name[88,89] ([89,90] name[90,91] )[91,92] {[93,94] function[96,104] name[105,106] ([106,107] )[107,108] {[109,110] return[113,119] name[120,121] ;[121,122] }[124,125] for[127,130] ([131,132] ;[132,133] ;[133,134] )[134,135] name[136,137] ([137,138] )[138,139] ;[139,140] }[141,142] end=143
```

## parses: tree

```
Program[0,143] sourceType="module"
  body: FunctionDeclaration[79,142]
    id: Identifier[88,89] name="f"
    params: Identifier[90,91] name="a"
    body: BlockStatement[93,142]
      body[0]: FunctionDeclaration[96,125]
        id: Identifier[105,106] name="k"
        body: BlockStatement[109,125]
          body: ReturnStatement[113,122]
            argument: Identifier[120,121] name="a"
      body[1]: ForStatement[127,140]
        body: ExpressionStatement[136,140]
          expression: CallExpression[136,139]
            callee: Identifier[136,137] name="k"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  function k() {
    return a;
  }
  for (;;) k();
}
```

## prints {"mode":"minify"}: code

```
function f(a){function k(){return a}for(;;)k()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(n){for(;;);}
```

## prints {"mode":"copy"}: code

```
// A call that folds to nothing, as a loop's body, prints the empty statement.
function f(a) {
	function k() {
		return a;
	}
	for (;;) k();
}

```
