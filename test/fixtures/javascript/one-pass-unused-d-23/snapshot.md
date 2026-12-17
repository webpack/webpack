## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ?[10,11] function[12,20] ([21,22] )[22,23] {[24,25] }[25,26] :[27,28] null[29,33] ;[33,34] name[35,36] =[37,38] num[39,40] ?[41,42] class[43,48] {[49,50] }[50,51] :[52,53] null[54,58] ;[58,59] name[60,61] =[62,63] {[64,65] name[66,67] :[67,68] num[69,70] ?[71,72] function[73,81] ([82,83] )[83,84] {[85,86] }[86,87] :[88,89] num[90,91] }[92,93] ;[93,94] name[95,96] ([96,97] num[97,98] ?[99,100] function[101,109] ([110,111] )[111,112] {[113,114] }[114,115] :[116,117] num[118,119] )[119,120] ;[120,121] end=122
```

## parses: tree

```
Program[0,122] sourceType="module"
  body[0]: VariableDeclaration[0,34] kind="var"
    declarations: VariableDeclarator[4,33]
      id: Identifier[4,5] name="x"
      init: ConditionalExpression[8,33]
        test: Literal[8,9] value=1 raw="1"
        consequent: FunctionExpression[12,26]
          body: BlockStatement[24,26]
        alternate: Literal[29,33] raw="null"
  body[1]: ExpressionStatement[35,59]
    expression: AssignmentExpression[35,58] operator="="
      left: Identifier[35,36] name="y"
      right: ConditionalExpression[39,58]
        test: Literal[39,40] value=1 raw="1"
        consequent: ClassExpression[43,51]
          body: ClassBody[49,51]
        alternate: Literal[54,58] raw="null"
  body[2]: ExpressionStatement[60,94]
    expression: AssignmentExpression[60,93] operator="="
      left: Identifier[60,61] name="o"
      right: ObjectExpression[64,93]
        properties: Property[66,91] kind="init"
          key: Identifier[66,67] name="a"
          value: ConditionalExpression[69,91]
            test: Literal[69,70] value=1 raw="1"
            consequent: FunctionExpression[73,87]
              body: BlockStatement[85,87]
            alternate: Literal[90,91] value=0 raw="0"
  body[3]: ExpressionStatement[95,121]
    expression: CallExpression[95,120]
      callee: Identifier[95,96] name="g"
      arguments: ConditionalExpression[97,119]
        test: Literal[97,98] value=1 raw="1"
        consequent: FunctionExpression[101,115]
          body: BlockStatement[113,115]
        alternate: Literal[118,119] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
var x = 1 ? function () {} : null;
y = 1 ? class {} : null;
o = { a: 1 ? function () {} : 0 };
g(1 ? function () {} : 0);
```

## prints {"mode":"minify"}: code

```
var x=1?function(){}:null;y=1?class{}:null;o={a:1?function(){}:0};g(1?function(){}:0);
```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"mangle":false}: code

```
var x=function(){};y=class{},o={a:function(){}},g(function(){});
```

## prints {"mode":"copy"}: code

```
var x = 1 ? function () {} : null;
y = 1 ? class {} : null;
o = { a: 1 ? function () {} : 0 };
g(1 ? function () {} : 0);

```
