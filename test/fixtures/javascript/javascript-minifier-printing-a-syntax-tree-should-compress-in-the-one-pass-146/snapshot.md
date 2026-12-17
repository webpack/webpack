## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] name[15,16] ([16,17] )[17,18] ;[18,19] function[20,28] name[29,30] ([30,31] )[31,32] {[33,34] name[35,42] .[42,43] name[43,46] ([46,47] name[47,48] ([48,49] )[49,50] )[50,51] }[52,53] }[54,55] )[55,56] ([56,57] )[57,58] end=58
```

## parses: tree

```
Program[0,58] sourceType="module"
  body: ExpressionStatement[0,58]
    expression: CallExpression[0,58]
      callee: FunctionExpression[1,55]
        body: BlockStatement[13,55]
          body[0]: ExpressionStatement[15,19]
            expression: CallExpression[15,18]
              callee: Identifier[15,16] name="u"
          body[1]: FunctionDeclaration[20,53]
            id: Identifier[29,30] name="u"
            body: BlockStatement[33,53]
              body: ExpressionStatement[35,51]
                expression: CallExpression[35,51]
                  callee: MemberExpression[35,46]
                    object: Identifier[35,42] name="console"
                    property: Identifier[43,46] name="log"
                  arguments: CallExpression[47,50]
                    callee: Identifier[47,48] name="g"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    u();
    function u() {
      console.log(g());
    }
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){u();function u(){console.log(g())}})();
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
console.log(g());
```

## prints {"mode":"copy"}: code

```
(function () { u(); function u() { console.log(g()) } })()
```
