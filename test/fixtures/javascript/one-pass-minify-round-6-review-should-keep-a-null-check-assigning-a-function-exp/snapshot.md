## tokenizes: tokens

```
name[0,1] ([1,2] function[2,10] name[11,12] ([12,13] name[13,14] )[14,15] {[15,16] return[16,22] ([22,23] name[23,24] =[24,25] name[25,26] )[26,27] ==/!=/===/!==[27,29] null[29,33] ?[33,34] name[34,35] .[35,36] name[36,42] :[42,43] void[43,47] num[48,49] }[49,50] ,[50,51] function[51,59] ([59,60] name[60,61] )[61,62] {[62,63] var[63,66] name[67,68] ;[68,69] return[69,75] ([75,76] name[76,77] =[77,78] name[78,79] )[79,80] ==/!=/===/!==[80,82] null[82,86] ?[86,87] name[87,88] .[88,89] name[89,95] :[95,96] void[96,100] num[101,102] }[102,103] )[103,104] ;[104,105] end=105
```

## parses: tree

```
Program[0,105] sourceType="module"
  body: ExpressionStatement[0,105]
    expression: CallExpression[0,104]
      callee: Identifier[0,1] name="h"
      arguments[0]: FunctionExpression[2,50]
        id: Identifier[11,12] name="f"
        params: Identifier[13,14] name="v"
        body: BlockStatement[15,50]
          body: ReturnStatement[16,49]
            argument: ConditionalExpression[22,49]
              test: BinaryExpression[22,33] operator="!="
                left: AssignmentExpression[23,26] operator="="
                  left: Identifier[23,24] name="f"
                  right: Identifier[25,26] name="v"
                right: Literal[29,33] raw="null"
              consequent: MemberExpression[34,42]
                object: Identifier[34,35] name="f"
                property: Identifier[36,42] name="answer"
              alternate: UnaryExpression[43,49] prefix operator="void"
                argument: Literal[48,49] value=0 raw="0"
      arguments[1]: FunctionExpression[51,103]
        params: Identifier[60,61] name="v"
        body: BlockStatement[62,103]
          body[0]: VariableDeclaration[63,69] kind="var"
            declarations: VariableDeclarator[67,68]
              id: Identifier[67,68] name="n"
          body[1]: ReturnStatement[69,102]
            argument: ConditionalExpression[75,102]
              test: BinaryExpression[75,86] operator="!="
                left: AssignmentExpression[76,79] operator="="
                  left: Identifier[76,77] name="n"
                  right: Identifier[78,79] name="v"
                right: Literal[82,86] raw="null"
              consequent: MemberExpression[87,95]
                object: Identifier[87,88] name="n"
                property: Identifier[89,95] name="answer"
              alternate: UnaryExpression[96,102] prefix operator="void"
                argument: Literal[101,102] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
h(
  function f(v) {
    return (f = v) != null ? f.answer : void 0;
  },
  function (v) {
    var n;
    return (n = v) != null ? n.answer : void 0;
  }
);
```

## prints {"mode":"minify"}: code

```
h(function f(v){return(f=v)!=null?f.answer:void 0},function(v){var n;return(n=v)!=null?n.answer:void 0});
```

## prints {"mode":"copy"}: code

```
h(function f(v){return(f=v)!=null?f.answer:void 0},function(v){var n;return(n=v)!=null?n.answer:void 0});
```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"mangle":false}: code

```
h(function f(v){return(f=v)!=null?f.answer:void 0},function(v){var n;return(n=v)?.answer});
```
