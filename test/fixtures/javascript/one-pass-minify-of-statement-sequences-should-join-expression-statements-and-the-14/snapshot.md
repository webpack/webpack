## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] name[13,14] ([14,15] )[15,16] ;[16,17] ([17,18] function[18,26] ([26,27] )[27,28] {[28,29] }[29,30] )[30,31] ([31,32] )[32,33] .[33,34] name[34,35] ([35,36] )[36,37] ;[37,38] return[38,44] name[45,46] }[46,47] end=47
```

## parses: tree

```
Program[0,47] sourceType="module"
  body: FunctionDeclaration[0,47]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,47]
      body[0]: ExpressionStatement[13,17]
        expression: CallExpression[13,16]
          callee: Identifier[13,14] name="a"
      body[1]: ExpressionStatement[17,38]
        expression: CallExpression[17,37]
          callee: MemberExpression[17,35]
            object: CallExpression[17,33]
              callee: FunctionExpression[18,30]
                body: BlockStatement[28,30]
            property: Identifier[34,35] name="x"
      body[2]: ReturnStatement[38,46]
        argument: Identifier[45,46] name="b"
```

## prints {"mode":"beautify"}: code

```
function f() {
  a();
  (function () {})().x();
  return b;
}
```

## prints {"mode":"minify"}: code

```
function f(){a();(function(){})().x();return b}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){return a(),(void 0).x(),b}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false},"source":"a.js"}: code

```
function f(){return a(),(void 0).x(),b}
```

## prints {"mode":"copy"}: code

```
function f(){a();(function(){})().x();return b}
```
