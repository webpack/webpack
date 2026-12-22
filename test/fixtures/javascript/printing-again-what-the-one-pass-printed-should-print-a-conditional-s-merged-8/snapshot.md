## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] name[14,15] =[15,16] name[16,17] *[17,18] ([18,19] function[19,27] ([27,28] name[28,29] )[29,30] {[30,31] return[31,37] name[38,39] }[39,40] )[40,41] ([41,42] name[42,43] ||[43,45] name[45,46] ([46,47] )[47,48] )[48,49] }[49,50] end=50
```

## parses: tree

```
Program[0,50] sourceType="module"
  body: FunctionDeclaration[0,50]
    id: Identifier[9,10] name="w"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,50]
      body: ExpressionStatement[14,49]
        expression: AssignmentExpression[14,49] operator="="
          left: Identifier[14,15] name="x"
          right: BinaryExpression[16,49] operator="*"
            left: Identifier[16,17] name="y"
            right: CallExpression[18,49]
              callee: FunctionExpression[19,40]
                params: Identifier[28,29] name="b"
                body: BlockStatement[30,40]
                  body: ReturnStatement[31,39]
                    argument: Identifier[38,39] name="b"
              arguments: LogicalExpression[42,48] operator="||"
                left: Identifier[42,43] name="a"
                right: CallExpression[45,48]
                  callee: Identifier[45,46] name="g"
```

## prints {"mode":"beautify"}: code

```
function w(a) {
  x =
    y *
    function (b) {
      return b;
    }(a || g());
}
```

## prints {"mode":"minify"}: code

```
function w(a){x=y*function(b){return b}(a||g())}
```

## prints {"mode":"copy"}: code

```
function w(a){x=y*(function(b){return b})(a||g())}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function w(a){x=y*(a||g())}
```
