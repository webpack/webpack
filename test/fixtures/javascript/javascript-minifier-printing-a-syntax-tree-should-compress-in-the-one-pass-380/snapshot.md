## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] return[16,22] name[23,24] ([24,25] name[25,26] )[26,27] ,[27,28] name[28,29] ?[29,30] name[30,31] :[31,32] name[32,33] =[33,34] num[34,35] }[35,36] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body: FunctionDeclaration[0,36]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[13,14] name="b"
    body: BlockStatement[15,36]
      body: ReturnStatement[16,35]
        argument: SequenceExpression[23,35]
          expressions[0]: CallExpression[23,27]
            callee: Identifier[23,24] name="g"
            arguments: Identifier[25,26] name="b"
          expressions[1]: ConditionalExpression[28,35]
            test: Identifier[28,29] name="a"
            consequent: Identifier[30,31] name="a"
            alternate: AssignmentExpression[32,35] operator="="
              left: Identifier[32,33] name="b"
              right: Literal[34,35] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f(a, b) {
  return g(b), a ? a : b = 1;
}
```

## prints {"mode":"minify"}: code

```
function f(a,b){return g(b),a?a:b=1}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(a,b){return g(b),a?a:1}
```

## prints {"mode":"copy"}: code

```
function f(a,b){return g(b),a?a:b=1}
```
