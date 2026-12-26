## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] )[15,16] {[17,18] function[20,28] name[29,33] ([33,34] )[34,35] {[36,37] }[37,38] name[40,44] ([44,45] )[45,46] ;[46,47] return[49,55] name[56,60] ;[60,61] }[62,63] name[64,71] .[71,72] name[72,75] ([75,76] typeof[76,82] name[83,88] ([88,89] )[89,90] )[90,91] ;[91,92] end=93
```

## parses: tree

```
Program[0,93] sourceType="module"
  body[0]: FunctionDeclaration[0,63]
    id: Identifier[9,14] name="build"
    body: BlockStatement[17,63]
      body[0]: FunctionDeclaration[20,38]
        id: Identifier[29,33] name="noop"
        body: BlockStatement[36,38]
      body[1]: ExpressionStatement[40,47]
        expression: CallExpression[40,46]
          callee: Identifier[40,44] name="noop"
      body[2]: ReturnStatement[49,61]
        argument: Identifier[56,60] name="noop"
  body[1]: ExpressionStatement[64,92]
    expression: CallExpression[64,91]
      callee: MemberExpression[64,75]
        object: Identifier[64,71] name="console"
        property: Identifier[72,75] name="log"
      arguments: UnaryExpression[76,90] prefix operator="typeof"
        argument: CallExpression[83,90]
          callee: Identifier[83,88] name="build"
```

## prints {"mode":"beautify"}: code

```
function build() {
  function noop() {}
  noop();
  return noop;
}
console.log(typeof build());
```

## prints {"mode":"minify"}: code

```
function build(){function noop(){}noop();return noop}console.log(typeof build());
```

## prints {"mode":"minify","compress":true,"mangle":false,"module":false}: code

```
function build(){return function(){}}console.log(typeof build());
```

## prints {"mode":"copy"}: code

```
function build() {
	function noop() {}
	noop();
	return noop;
}
console.log(typeof build());

```
