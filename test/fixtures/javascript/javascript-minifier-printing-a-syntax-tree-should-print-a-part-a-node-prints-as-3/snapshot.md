## tokenizes: tokens

```
name[0,1] =[1,2] {[2,3] name[3,4] :[4,5] num[5,6] ||[6,8] ([8,9] ([9,10] )[10,11] =>[11,13] num[13,14] )[14,15] ,[15,16] [[16,17] num[17,18] ||[18,20] ([20,21] ([21,22] )[22,23] =>[23,25] num[25,26] )[26,27] ][27,28] :[28,29] num[29,30] }[30,31] ,[31,32] name[32,33] =[33,34] [[34,35] num[35,36] ||[36,38] ([38,39] ([39,40] )[40,41] =>[41,43] num[43,44] )[44,45] ][45,46] end=46
```

## parses: tree

```
Program[0,46] sourceType="module"
  body: ExpressionStatement[0,46]
    expression: SequenceExpression[0,46]
      expressions[0]: AssignmentExpression[0,31] operator="="
        left: Identifier[0,1] name="x"
        right: ObjectExpression[2,31]
          properties[0]: Property[3,15] kind="init"
            key: Identifier[3,4] name="k"
            value: LogicalExpression[5,15] operator="||"
              left: Literal[5,6] value=0 raw="0"
              right: ArrowFunctionExpression[9,14] expression
                body: Literal[13,14] value=1 raw="1"
          properties[1]: Property[16,30] computed kind="init"
            key: LogicalExpression[17,27] operator="||"
              left: Literal[17,18] value=0 raw="0"
              right: ArrowFunctionExpression[21,26] expression
                body: Literal[25,26] value=1 raw="1"
            value: Literal[29,30] value=1 raw="1"
      expressions[1]: AssignmentExpression[32,46] operator="="
        left: Identifier[32,33] name="y"
        right: ArrayExpression[34,46]
          elements: LogicalExpression[35,45] operator="||"
            left: Literal[35,36] value=0 raw="0"
            right: ArrowFunctionExpression[39,44] expression
              body: Literal[43,44] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
x = { k: 0 || (() => 1), [0 || (() => 1)]: 1 }, y = [0 || (() => 1)];
```

## prints {"mode":"minify"}: code

```
x={k:0||(()=>1),[0||(()=>1)]:1},y=[0||(()=>1)];
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
x={k:()=>1,[()=>1]:1},y=[()=>1];
```

## prints {"mode":"copy"}: code

```
x={k:0||(()=>1),[0||(()=>1)]:1},y=[0||(()=>1)]
```
