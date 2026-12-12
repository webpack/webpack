## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] return[14,20] [[20,21] !/~[21,22] name[22,23] ?[23,24] name[24,25] :[25,26] name[26,27] ,[27,28] !/~[28,29] ([29,30] name[30,31] ||[31,33] name[33,34] )[34,35] ?[35,36] name[36,37] :[37,38] name[38,39] ,[39,40] !/~[40,41] ++/--[42,44] name[44,45] ?[45,46] name[46,47] :[47,48] name[48,49] ,[49,50] !/~[50,51] !/~[51,52] name[52,53] ?[53,54] name[54,55] :[55,56] name[56,57] ][57,58] }[58,59] end=59
```

## parses: tree

```
Program[0,59] sourceType="module"
  body: FunctionDeclaration[0,59]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,59]
      body: ReturnStatement[14,58]
        argument: ArrayExpression[20,58]
          elements[0]: ConditionalExpression[21,27]
            test: UnaryExpression[21,23] prefix operator="!"
              argument: Identifier[22,23] name="a"
            consequent: Identifier[24,25] name="b"
            alternate: Identifier[26,27] name="c"
          elements[1]: ConditionalExpression[28,39]
            test: UnaryExpression[28,35] prefix operator="!"
              argument: LogicalExpression[30,34] operator="||"
                left: Identifier[30,31] name="a"
                right: Identifier[33,34] name="b"
            consequent: Identifier[36,37] name="c"
            alternate: Identifier[38,39] name="d"
          elements[2]: ConditionalExpression[40,49]
            test: UnaryExpression[40,45] prefix operator="!"
              argument: UpdateExpression[42,45] prefix operator="--"
                argument: Identifier[44,45] name="a"
            consequent: Identifier[46,47] name="b"
            alternate: Identifier[48,49] name="c"
          elements[3]: ConditionalExpression[50,57]
            test: UnaryExpression[50,53] prefix operator="!"
              argument: UnaryExpression[51,53] prefix operator="!"
                argument: Identifier[52,53] name="a"
            consequent: Identifier[54,55] name="b"
            alternate: Identifier[56,57] name="c"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  return [!a ? b : c, !(a || b) ? c : d, !--a ? b : c, !!a ? b : c];
}
```

## prints {"mode":"minify"}: code

```
function f(a){return[!a?b:c,!(a||b)?c:d,!--a?b:c,!!a?b:c]}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(a){return[a?c:b,a||b?d:c,--a?c:b,a?b:c]}
```

## prints {"mode":"copy"}: code

```
function f(a){return[!a?b:c,!(a||b)?c:d,! --a?b:c,!!a?b:c]}
```
