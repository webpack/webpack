## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] name[13,14] ([14,15] )[15,16] ;[16,17] ([17,18] function[18,26] ([26,27] )[27,28] {[28,29] }[29,30] )[30,31] .[31,32] name[32,36] ([36,37] num[37,38] )[38,39] ;[39,40] return[40,46] name[47,48] }[48,49] end=49
```

## parses: tree

```
Program[0,49] sourceType="module"
  body: FunctionDeclaration[0,49]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,49]
      body[0]: ExpressionStatement[13,17]
        expression: CallExpression[13,16]
          callee: Identifier[13,14] name="a"
      body[1]: ExpressionStatement[17,40]
        expression: CallExpression[17,39]
          callee: MemberExpression[17,36]
            object: FunctionExpression[18,30]
              body: BlockStatement[28,30]
            property: Identifier[32,36] name="call"
          arguments: Literal[37,38] value=1 raw="1"
      body[2]: ReturnStatement[40,48]
        argument: Identifier[47,48] name="b"
```

## prints {"mode":"beautify"}: code

```
function f() {
  a();
  (function () {}).call(1);
  return b;
}
```

## prints {"mode":"minify"}: code

```
function f(){a();(function(){}).call(1);return b}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){return a(),function(){}.call(1),b}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false},"source":"a.js"}: code

```
function f(){return a(),function(){}.call(1),b}
```

## prints {"mode":"copy"}: code

```
function f(){a();(function(){}).call(1);return b}
```
