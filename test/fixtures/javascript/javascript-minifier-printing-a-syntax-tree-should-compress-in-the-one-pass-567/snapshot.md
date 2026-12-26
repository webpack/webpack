## tokenizes: tokens

```
!/~[0,1] comment[1,14|3,12|1,3]/* name[14,15] ([15,16] name[16,17] ([17,18] )[18,19] ,[19,20] name[20,21] ([21,22] )[22,23] )[23,24] ;[24,25] !/~[25,26] comment[26,39|28,37|26,28]/* name[39,40] ([40,41] ([41,42] name[42,43] ([43,44] )[44,45] ,[45,46] name[46,47] ([47,48] )[48,49] )[49,50] )[50,51] ;[51,52] comment[52,65|54,63|52,54]/* name[65,66] ([66,67] function[67,75] ([75,76] )[76,77] {[77,78] name[78,79] ([79,80] )[80,81] }[81,82] ([82,83] )[83,84] )[84,85] end=85
```

## parses: tree

```
Program[0,85] sourceType="module"
  body[0]: ExpressionStatement[0,25]
    expression: UnaryExpression[0,24] prefix operator="!"
      argument: CallExpression[14,24]
        callee: Identifier[14,15] name="f"
        arguments[0]: CallExpression[16,19]
          callee: Identifier[16,17] name="g"
        arguments[1]: CallExpression[20,23]
          callee: Identifier[20,21] name="h"
  body[1]: ExpressionStatement[25,52]
    expression: UnaryExpression[25,51] prefix operator="!"
      argument: CallExpression[39,51]
        callee: Identifier[39,40] name="f"
        arguments: SequenceExpression[42,49]
          expressions[0]: CallExpression[42,45]
            callee: Identifier[42,43] name="g"
          expressions[1]: CallExpression[46,49]
            callee: Identifier[46,47] name="h"
  body[2]: ExpressionStatement[65,85]
    expression: CallExpression[65,85]
      callee: Identifier[65,66] name="f"
      arguments: CallExpression[67,84]
        callee: FunctionExpression[67,82]
          body: BlockStatement[77,82]
            body: ExpressionStatement[78,81]
              expression: CallExpression[78,81]
                callee: Identifier[78,79] name="g"
```

## prints {"mode":"beautify"}: code

```
!f(g(), h());
!f((g(), h()));
f(
  function () {
    g();
  }()
);
```

## prints {"mode":"minify"}: code

```
!f(g(),h());!f((g(),h()));f(function(){g()}());
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
g(),h();g(),h();g();
```

## prints {"mode":"copy"}: code

```
!/*@__PURE__*/f(g(),h());!/*@__PURE__*/f((g(),h()));/*@__PURE__*/f(function(){g()}())
```
