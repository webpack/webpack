## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,13] )[13,14] {[14,15] ([15,16] [[16,17] ,[17,18] ([18,19] name[19,20] +/-[20,21] num[21,22] )[22,23] ][23,24] ,[24,25] name[25,26] ([26,27] )[27,28] )[28,29] ;[29,30] ([30,31] {[31,32] name[32,33] :[33,34] ([34,35] name[35,36] ([36,37] )[37,38] )[38,39] }[39,40] )[40,41] ;[41,42] [[42,43] ([43,44] name[44,45] ([45,46] )[46,47] )[47,48] ,[48,49] ,[49,50] ([50,51] name[51,52] ([52,53] )[53,54] )[54,55] ][55,56] }[56,57] end=57
```

## parses: tree

```
Program[0,57] sourceType="module"
  body: FunctionDeclaration[0,57]
    id: Identifier[9,10] name="f"
    params: Identifier[11,13] name="p3"
    body: BlockStatement[14,57]
      body[0]: ExpressionStatement[15,30]
        expression: SequenceExpression[16,28]
          expressions[0]: ArrayExpression[16,24]
            elements[0]: null
            elements[1]: BinaryExpression[19,22] operator="+"
              left: Identifier[19,20] name="b"
              right: Literal[21,22] value=1 raw="1"
          expressions[1]: CallExpression[25,28]
            callee: Identifier[25,26] name="g"
      body[1]: ExpressionStatement[30,42]
        expression: ObjectExpression[31,40]
          properties: Property[32,39] kind="init"
            key: Identifier[32,33] name="a"
            value: CallExpression[35,38]
              callee: Identifier[35,36] name="h"
      body[2]: ExpressionStatement[42,56]
        expression: ArrayExpression[42,56]
          elements[0]: CallExpression[44,47]
            callee: Identifier[44,45] name="k"
          elements[1]: null
          elements[2]: CallExpression[51,54]
            callee: Identifier[51,52] name="m"
```

## prints {"mode":"beautify"}: code

```
function f(p3) {
  [, b + 1], g();
  ({ a: h() });
  [k(), , m()];
}
```

## prints {"mode":"minify"}: code

```
function f(p3){[,b+1],g();({a:h()});[k(),,m()]}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
function f(p3){b+1,g(),h(),k(),m()}
```

## prints {"mode":"copy"}: code

```
function f(p3){([,(b+1)],g());({a:(h())});[(k()),,(m())]}
```
