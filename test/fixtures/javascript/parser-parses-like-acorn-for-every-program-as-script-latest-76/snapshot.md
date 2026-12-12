## tokenizes: tokens

```
name[0,1] =[2,3] ([4,5] [[5,6] name[6,7] ][7,8] )[8,9] =>[10,12] num[13,14] ;[14,15] name[16,17] =[18,19] ([20,21] {[21,22] name[22,23] }[23,24] )[24,25] =>[26,28] num[29,30] ;[30,31] name[32,33] =[34,35] ([36,37] {[37,38] name[38,39] =[40,41] num[42,43] }[43,44] )[44,45] =>[46,48] num[49,50] ;[50,51] end=51
```

## parses: tree

```
Program[0,51] sourceType="module"
  body[0]: ExpressionStatement[0,15]
    expression: AssignmentExpression[0,14] operator="="
      left: Identifier[0,1] name="x"
      right: ArrowFunctionExpression[4,14] expression
        params: ArrayPattern[5,8]
          elements: Identifier[6,7] name="a"
        body: Literal[13,14] value=1 raw="1"
  body[1]: ExpressionStatement[16,31]
    expression: AssignmentExpression[16,30] operator="="
      left: Identifier[16,17] name="x"
      right: ArrowFunctionExpression[20,30] expression
        params: ObjectPattern[21,24]
          properties: Property[22,23] shorthand kind="init"
            key: Identifier[22,23] name="a"
            value: Identifier[22,23] name="a"
        body: Literal[29,30] value=1 raw="1"
  body[2]: ExpressionStatement[32,51]
    expression: AssignmentExpression[32,50] operator="="
      left: Identifier[32,33] name="x"
      right: ArrowFunctionExpression[36,50] expression
        params: ObjectPattern[37,44]
          properties: Property[38,43] shorthand kind="init"
            key: Identifier[38,39] name="a"
            value: AssignmentPattern[38,43]
              left: Identifier[38,39] name="a"
              right: Literal[42,43] value=1 raw="1"
        body: Literal[49,50] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
x = ([a]) => 1;
x = ({ a }) => 1;
x = ({ a = 1 }) => 1;
```

## prints {"mode":"minify"}: code

```
x=([a])=>1;x=({a})=>1;x=({a=1})=>1;
```

## prints {"mode":"copy"}: code

```
x = ([a]) => 1; x = ({a}) => 1; x = ({a = 1}) => 1;
```
