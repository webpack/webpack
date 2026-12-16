## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] ([14,15] name[15,16] ,[16,17] function[17,25] ([25,26] )[26,27] {[27,28] name[28,29] ([29,30] this[30,34] )[34,35] }[35,36] )[36,37] ([37,38] )[38,39] ,[39,40] name[40,41] =[41,42] ([42,43] name[43,44] ,[44,45] function[45,53] ([53,54] )[54,55] {[55,56] }[56,57] )[57,58] ([58,59] )[59,60] ,[60,61] new[61,64] ([64,65] name[65,66] ,[66,67] function[67,75] ([75,76] )[76,77] {[77,78] }[78,79] )[79,80] ([80,81] num[81,82] )[82,83] ,[83,84] new[84,87] ([87,88] name[88,89] ,[89,90] class[90,95] {[95,96] }[96,97] )[97,98] }[98,99] end=99
```

## parses: tree

```
Program[0,99] sourceType="module"
  body: FunctionDeclaration[0,99]
    id: Identifier[9,10] name="g"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,99]
      body: ExpressionStatement[14,98]
        expression: SequenceExpression[14,98]
          expressions[0]: CallExpression[14,39]
            callee: SequenceExpression[15,36]
              expressions[0]: Identifier[15,16] name="a"
              expressions[1]: FunctionExpression[17,36]
                body: BlockStatement[27,36]
                  body: ExpressionStatement[28,35]
                    expression: CallExpression[28,35]
                      callee: Identifier[28,29] name="h"
                      arguments: ThisExpression[30,34]
          expressions[1]: AssignmentExpression[40,60] operator="="
            left: Identifier[40,41] name="x"
            right: CallExpression[42,60]
              callee: SequenceExpression[43,57]
                expressions[0]: Identifier[43,44] name="a"
                expressions[1]: FunctionExpression[45,57]
                  body: BlockStatement[55,57]
          expressions[2]: NewExpression[61,83]
            callee: SequenceExpression[65,79]
              expressions[0]: Identifier[65,66] name="a"
              expressions[1]: FunctionExpression[67,79]
                body: BlockStatement[77,79]
            arguments: Literal[81,82] value=1 raw="1"
          expressions[3]: NewExpression[84,98]
            callee: SequenceExpression[88,97]
              expressions[0]: Identifier[88,89] name="a"
              expressions[1]: ClassExpression[90,97]
                body: ClassBody[95,97]
```

## prints {"mode":"beautify"}: code

```
function g(a) {
  (
    a,
    function () {
      h(this);
    }
  )(),
  x = (a, function () {})(),
  new (a, function () {})(1),
  new (a, class {})();
}
```

## prints {"mode":"minify"}: code

```
function g(a){(a,function(){h(this)})(),x=(a,function(){})(),new(a,function(){})(1),new(a,class{})}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
function g(a){(function(){h(this)})(),x=function(){}(),new function(){}(1),new class{}}
```

## prints {"mode":"copy"}: code

```
function g(a){(a,function(){h(this)})(),x=(a,function(){})(),new(a,function(){})(1),new(a,class{})}
```
