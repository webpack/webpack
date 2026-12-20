## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] if[16,18] ([18,19] name[19,20] )[20,21] name[21,22] ([22,23] )[23,24] ;[24,25] else[25,29] if[30,32] ([32,33] name[33,34] ([34,35] )[35,36] )[36,37] name[37,38] ([38,39] )[39,40] ,[40,41] name[41,42] ([42,43] )[43,44] ;[44,45] else[45,49] name[50,51] ([51,52] )[52,53] ,[53,54] name[54,55] ([55,56] )[56,57] }[57,58] end=58
```

## parses: tree

```
Program[0,58] sourceType="module"
  body: FunctionDeclaration[0,58]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="c"
    params[1]: Identifier[13,14] name="d"
    body: BlockStatement[15,58]
      body: IfStatement[16,57]
        test: Identifier[19,20] name="d"
        consequent: ExpressionStatement[21,25]
          expression: CallExpression[21,24]
            callee: Identifier[21,22] name="k"
        alternate: IfStatement[30,57]
          test: CallExpression[33,36]
            callee: Identifier[33,34] name="c"
          consequent: ExpressionStatement[37,45]
            expression: SequenceExpression[37,44]
              expressions[0]: CallExpression[37,40]
                callee: Identifier[37,38] name="g"
              expressions[1]: CallExpression[41,44]
                callee: Identifier[41,42] name="h"
          alternate: ExpressionStatement[50,57]
            expression: SequenceExpression[50,57]
              expressions[0]: CallExpression[50,53]
                callee: Identifier[50,51] name="g"
              expressions[1]: CallExpression[54,57]
                callee: Identifier[54,55] name="h"
```

## prints {"mode":"beautify"}: code

```
function f(c, d) {
  if (d) k(); else if (c()) g(), h(); else g(), h();
}
```

## prints {"mode":"minify"}: code

```
function f(c,d){if(d)k();else if(c())g(),h();else g(),h()}
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
function f(c,d){d?k():(c(),g(),h())}
```

## prints {"mode":"copy"}: code

```
function f(c,d){if(d)k();else if(c())g(),h();else g(),h()}
```
