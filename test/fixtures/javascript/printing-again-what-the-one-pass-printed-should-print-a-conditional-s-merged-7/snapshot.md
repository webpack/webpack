## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] name[14,15] =[15,16] ([16,17] function[17,25] ([25,26] name[26,27] )[27,28] {[28,29] return[29,35] name[36,37] }[37,38] )[38,39] ([39,40] name[40,41] ||[41,43] name[43,44] ([44,45] )[45,46] )[46,47] }[47,48] end=48
```

## parses: tree

```
Program[0,48] sourceType="module"
  body: FunctionDeclaration[0,48]
    id: Identifier[9,10] name="w"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,48]
      body: ExpressionStatement[14,47]
        expression: AssignmentExpression[14,47] operator="="
          left: Identifier[14,15] name="x"
          right: CallExpression[16,47]
            callee: FunctionExpression[17,38]
              params: Identifier[26,27] name="b"
              body: BlockStatement[28,38]
                body: ReturnStatement[29,37]
                  argument: Identifier[36,37] name="b"
            arguments: LogicalExpression[40,46] operator="||"
              left: Identifier[40,41] name="a"
              right: CallExpression[43,46]
                callee: Identifier[43,44] name="g"
```

## prints {"mode":"beautify"}: code

```
function w(a) {
  x =
    function (b) {
      return b;
    }(a || g());
}
```

## prints {"mode":"minify"}: code

```
function w(a){x=function(b){return b}(a||g())}
```

## prints {"mode":"copy"}: code

```
function w(a){x=(function(b){return b})(a||g())}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function w(a){x=a||g()}
```
