## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] function[15,23] name[24,27] ([27,28] )[28,29] {[30,31] return[32,38] name[39,40] ([40,41] )[41,42] }[43,44] name[45,46] ([46,47] name[47,50] ,[50,51] name[52,55] )[55,56] }[57,58] end=58
```

## parses: tree

```
Program[0,58] sourceType="module"
  body: FunctionDeclaration[0,58]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,58]
      body[0]: FunctionDeclaration[15,44]
        id: Identifier[24,27] name="foo"
        body: BlockStatement[30,44]
          body: ReturnStatement[32,42]
            argument: CallExpression[39,42]
              callee: Identifier[39,40] name="h"
      body[1]: ExpressionStatement[45,56]
        expression: CallExpression[45,56]
          callee: Identifier[45,46] name="g"
          arguments[0]: Identifier[47,50] name="foo"
          arguments[1]: Identifier[52,55] name="foo"
```

## prints {"mode":"beautify"}: code

```
function f() {
  function foo() {
    return h();
  }
  g(foo, foo);
}
```

## prints {"mode":"minify"}: code

```
function f(){function foo(){return h()}g(foo,foo)}
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
function f(){function o(){return h()}g(o,o)}
```

## prints {"mode":"minify","compress":{},"mangle":{},"keepFnames":false,"keep_fnames":true}: code

```
function f(){function o(){return h()}g(o,o)}
```

## prints {"mode":"minify","compress":{},"mangle":{},"keepFnames":true}: code

```
function f(){function foo(){return h()}g(foo,foo)}
```

## prints {"mode":"minify","compress":{},"mangle":{},"keep_fnames":true}: code

```
function f(){function foo(){return h()}g(foo,foo)}
```

## prints {"mode":"minify","compress":{},"mangle":{"keepFnames":true}}: code

```
function f(){function foo(){return h()}g(foo,foo)}
```

## prints {"mode":"minify","compress":{},"mangle":{"keep_fnames":true}}: code

```
function f(){function foo(){return h()}g(foo,foo)}
```

## prints {"mode":"copy"}: code

```
function f() { function foo() { return h() } g(foo, foo) }
```
