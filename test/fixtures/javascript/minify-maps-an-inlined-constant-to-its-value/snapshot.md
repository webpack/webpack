## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[14,15] const[17,22] name[23,24] =[25,26] ([27,28] string[28,36|29,35]="module" )[36,37] ;[37,38] name[40,41] .[41,42] name[42,43] ([43,44] name[44,45] )[45,46] ;[46,47] }[48,49] name[50,51] ([51,52] name[52,59] )[59,60] ;[60,61] end=62
```

## parses: tree

```
Program[0,62] sourceType="module"
  body[0]: FunctionDeclaration[0,49]
    id: Identifier[9,10] name="m"
    params: Identifier[11,12] name="e"
    body: BlockStatement[14,49]
      body[0]: VariableDeclaration[17,38] kind="const"
        declarations: VariableDeclarator[23,37]
          id: Identifier[23,24] name="X"
          init: Literal[28,36] value="module" raw="\"module\""
      body[1]: ExpressionStatement[40,47]
        expression: CallExpression[40,46]
          callee: MemberExpression[40,43]
            object: Identifier[40,41] name="e"
            property: Identifier[42,43] name="d"
          arguments: Identifier[44,45] name="X"
  body[1]: ExpressionStatement[50,61]
    expression: CallExpression[50,60]
      callee: Identifier[50,51] name="m"
      arguments: Identifier[52,59] name="exports"
```

## prints {"mode":"beautify"}: code

```
function m(e) {
  const X = "module";
  e.d(X);
}
m(exports);
```

## prints {"mode":"minify"}: code

```
function m(e){const X="module";e.d(X)}m(exports);
```

## prints {"mode":"copy"}: code

```
function m(e) {
	const X = ("module");
	e.d(X);
}
m(exports);

```

## prints {"mode":"minify","mangle":false}: code

```
function m(e){e.d("module")}m(exports);
```
