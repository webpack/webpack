## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] var[13,16] name[17,20] ;[20,21] var[21,24] name[25,31] ;[31,32] name[32,39] .[39,40] name[40,43] ([43,44] name[44,47] ,[47,48] name[48,54] )[54,55] }[55,56] name[56,57] ([57,58] )[58,59] ;[59,60] end=61
```

## parses: tree

```
Program[0,61] sourceType="module"
  body[0]: FunctionDeclaration[0,56]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,56]
      body[0]: VariableDeclaration[13,21] kind="var"
        declarations: VariableDeclarator[17,20]
          id: Identifier[17,20] name="foo"
      body[1]: VariableDeclaration[21,32] kind="var"
        declarations: VariableDeclarator[25,31]
          id: Identifier[25,31] name="foobar"
      body[2]: ExpressionStatement[32,55]
        expression: CallExpression[32,55]
          callee: MemberExpression[32,43]
            object: Identifier[32,39] name="console"
            property: Identifier[40,43] name="log"
          arguments[0]: Identifier[44,47] name="foo"
          arguments[1]: Identifier[48,54] name="foobar"
  body[1]: ExpressionStatement[56,60]
    expression: CallExpression[56,59]
      callee: Identifier[56,57] name="f"
```

## prints {"mode":"beautify"}: code

```
function f() {
  var foo;
  var foobar;
  console.log(foo, foobar);
}
f();
```

## prints {"mode":"minify"}: code

```
function f(){var foo;var foobar;console.log(foo,foobar)}f();
```

## prints {"mode":"minify","compress":{"defaults":false},"mangle":false}: code

```
function f(){var foo,foobar;console.log(foo,foobar)}f();
```

## prints {"mode":"copy"}: code

```
function f(){var foo;var foobar;console.log(foo,foobar)}f();

```
