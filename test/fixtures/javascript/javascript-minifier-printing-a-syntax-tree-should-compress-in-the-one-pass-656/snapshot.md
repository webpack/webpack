## tokenizes: tokens

```
name[0,1] =[1,2] [[2,3] name[3,8] .[8,9] name[9,11] ([11,12] ...[12,15] [[15,16] num[16,17] ,[17,18] num[18,19] ][19,20] )[20,21] ,[21,22] name[22,27] .[27,28] name[28,30] ([30,31] num[31,32] ,[32,33] ...[33,36] [[36,37] num[37,38] ,[38,39] num[39,40] ][40,41] ,[41,42] num[42,43] )[43,44] ][44,45] end=45
```

## parses: tree

```
Program[0,45] sourceType="module"
  body: ExpressionStatement[0,45]
    expression: AssignmentExpression[0,45] operator="="
      left: Identifier[0,1] name="x"
      right: ArrayExpression[2,45]
        elements[0]: CallExpression[3,21]
          callee: MemberExpression[3,11]
            object: Identifier[3,8] name="Array"
            property: Identifier[9,11] name="of"
          arguments: SpreadElement[12,20]
            argument: ArrayExpression[15,20]
              elements[0]: Literal[16,17] value=1 raw="1"
              elements[1]: Literal[18,19] value=2 raw="2"
        elements[1]: CallExpression[22,44]
          callee: MemberExpression[22,30]
            object: Identifier[22,27] name="Array"
            property: Identifier[28,30] name="of"
          arguments[0]: Literal[31,32] value=0 raw="0"
          arguments[1]: SpreadElement[33,41]
            argument: ArrayExpression[36,41]
              elements[0]: Literal[37,38] value=1 raw="1"
              elements[1]: Literal[39,40] value=2 raw="2"
          arguments[2]: Literal[42,43] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
x = [Array.of(...[1, 2]), Array.of(0, ...[1, 2], 3)];
```

## prints {"mode":"minify"}: code

```
x=[Array.of(...[1,2]),Array.of(0,...[1,2],3)];
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x=[[1,2],[0,1,2,3]];
```

## prints {"mode":"copy"}: code

```
x=[Array.of(...[1,2]),Array.of(0,...[1,2],3)]
```
