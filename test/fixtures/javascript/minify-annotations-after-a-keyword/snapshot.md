## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] return[16,22] comment[23,36|25,34|23,25]/* name[37,38] ([38,39] )[39,40] ;[40,41] }[42,43] function[44,52] name[53,54] ([54,55] )[55,56] {[57,58] throw[60,65] comment[66,83|68,81|66,68]/* name[84,85] ([85,86] )[86,87] ;[87,88] }[89,90] function[91,99] name[100,101] ([101,102] )[102,103] {[104,105] return[107,113] comment[114,122|116,120|114,116]/* comment[123,136|125,134|123,125]/* name[137,138] ([138,139] )[139,140] ;[140,141] }[142,143] end=144
```

## parses: tree

```
Program[0,144] sourceType="module"
  body[0]: FunctionDeclaration[0,43]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,43]
      body: ReturnStatement[16,41]
        argument: CallExpression[37,40]
          callee: Identifier[37,38] name="g"
  body[1]: FunctionDeclaration[44,90]
    id: Identifier[53,54] name="h"
    body: BlockStatement[57,90]
      body: ThrowStatement[60,88]
        argument: CallExpression[84,87]
          callee: Identifier[84,85] name="g"
  body[2]: FunctionDeclaration[91,143]
    id: Identifier[100,101] name="k"
    body: BlockStatement[104,143]
      body: ReturnStatement[107,141]
        argument: CallExpression[137,140]
          callee: Identifier[137,138] name="g"
```

## prints {"mode":"beautify"}: code

```
function f() {
  return g();
}
function h() {
  throw g();
}
function k() {
  return g();
}
```

## prints {"mode":"minify"}: code

```
function f(){return g()}function h(){throw g()}function k(){return g()}
```

## prints {"mode":"minify","compress":false,"mangle":false,"format":{"comments":"all","preserveAnnotations":true}}: code

```
function f(){/*#__PURE__*/return g()}function h(){/*@__NOINLINE__*/throw g()}function k(){/*! a */ /*#__PURE__*/return g()}
```

## prints {"mode":"minify","compress":false,"mangle":false,"format":{"comments":"some","preserveAnnotations":true}}: code

```
function f(){/*#__PURE__*/return g()}function h(){/*@__NOINLINE__*/throw g()}function k(){/*! a */ /*#__PURE__*/return g()}
```

## prints {"mode":"copy"}: code

```
function f() {
	return /*#__PURE__*/ g();
}
function h() {
	throw /*@__NOINLINE__*/ g();
}
function k() {
	return /*! a */ /*#__PURE__*/ g();
}

```
