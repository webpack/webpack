## tokenizes: tokens

```
name[0,1] =[2,3] function[4,12] name[13,14] ([14,15] )[15,16] {[17,18] name[19,20] =[21,22] num[23,24] }[25,26] ;[26,27] name[28,29] =[30,31] function[32,40] ([41,42] )[42,43] {[44,45] }[45,46] ;[46,47] name[48,49] =[50,51] name[52,57] function[58,66] ([67,68] )[68,69] {[70,71] }[71,72] ;[72,73] name[74,75] =[76,77] function[78,86] *[86,87] ([88,89] )[89,90] {[91,92] }[92,93] ;[93,94] end=94
```

## parses: tree

```
Program[0,94] sourceType="module"
  body[0]: ExpressionStatement[0,27]
    expression: AssignmentExpression[0,26] operator="="
      left: Identifier[0,1] name="x"
      right: FunctionExpression[4,26]
        id: Identifier[13,14] name="f"
        body: BlockStatement[17,26]
          body: ExpressionStatement[19,24]
            expression: AssignmentExpression[19,24] operator="="
              left: Identifier[19,20] name="f"
              right: Literal[23,24] value=1 raw="1"
  body[1]: ExpressionStatement[28,47]
    expression: AssignmentExpression[28,46] operator="="
      left: Identifier[28,29] name="x"
      right: FunctionExpression[32,46]
        body: BlockStatement[44,46]
  body[2]: ExpressionStatement[48,73]
    expression: AssignmentExpression[48,72] operator="="
      left: Identifier[48,49] name="x"
      right: FunctionExpression[52,72] async
        body: BlockStatement[70,72]
  body[3]: ExpressionStatement[74,94]
    expression: AssignmentExpression[74,93] operator="="
      left: Identifier[74,75] name="x"
      right: FunctionExpression[78,93] generator
        body: BlockStatement[91,93]
```

## prints {"mode":"beautify"}: code

```
x =
  function f() {
    f = 1;
  };
x = function() {};
x = async function() {};
x = function*() {};
```

## prints {"mode":"minify"}: code

```
x=function f(){f=1};x=function(){};x=async function(){};x=function*(){};
```

## prints {"mode":"copy"}: code

```
x = function f() { f = 1 }; x = function () {}; x = async function () {}; x = function* () {};
```
