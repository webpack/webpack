## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] return[14,20] [[20,21] !/~[21,22] ([22,23] num[23,24] ||[24,26] ([26,27] name[27,28] =[28,29] name[29,30] )[30,31] )[31,32] ?[32,33] name[33,34] :[34,35] name[35,36] ,[36,37] !/~[37,38] ([38,39] num[39,40] ||[40,42] ([42,43] name[43,44] ([44,45] )[45,46] ,[46,47] name[47,48] )[48,49] ([49,50] )[50,51] )[51,52] ?[52,53] name[53,54] :[54,55] name[55,56] ][56,57] }[57,58] end=58
```

## parses: tree

```
Program[0,58] sourceType="module"
  body: FunctionDeclaration[0,58]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="b"
    body: BlockStatement[13,58]
      body: ReturnStatement[14,57]
        argument: ArrayExpression[20,57]
          elements[0]: ConditionalExpression[21,36]
            test: UnaryExpression[21,32] prefix operator="!"
              argument: LogicalExpression[23,31] operator="||"
                left: Literal[23,24] value=0 raw="0"
                right: AssignmentExpression[27,30] operator="="
                  left: Identifier[27,28] name="a"
                  right: Identifier[29,30] name="b"
            consequent: Identifier[33,34] name="c"
            alternate: Identifier[35,36] name="d"
          elements[1]: ConditionalExpression[37,56]
            test: UnaryExpression[37,52] prefix operator="!"
              argument: LogicalExpression[39,51] operator="||"
                left: Literal[39,40] value=0 raw="0"
                right: CallExpression[42,51]
                  callee: SequenceExpression[43,48]
                    expressions[0]: CallExpression[43,46]
                      callee: Identifier[43,44] name="x"
                    expressions[1]: Identifier[47,48] name="b"
            consequent: Identifier[53,54] name="c"
            alternate: Identifier[55,56] name="d"
```

## prints {"mode":"beautify"}: code

```
function f(b) {
  return [!(0 || (a = b)) ? c : d, !(0 || (x(), b)()) ? c : d];
}
```

## prints {"mode":"minify"}: code

```
function f(b){return[!(0||(a=b))?c:d,!(0||(x(),b)())?c:d]}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(b){return[(a=b)?d:c,(x(),b)()?d:c]}
```

## prints {"mode":"copy"}: code

```
function f(b){return[!(0||(a=b))?c:d,!(0||(x(),b)())?c:d]}
```
