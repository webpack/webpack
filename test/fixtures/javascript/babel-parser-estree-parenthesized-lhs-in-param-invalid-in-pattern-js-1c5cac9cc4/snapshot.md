## tokenizes: tokens

```
([0,1] {[1,2] name[3,4] :[4,5] ([6,7] name[7,8] )[8,9] }[10,11] =[12,13] num[14,15] )[15,16] =>[17,19] {[20,21] }[21,22] ;[22,23] ([24,25] {[25,26] name[27,28] :[28,29] [[30,31] ([31,32] name[32,33] )[33,34] ][34,35] }[36,37] =[38,39] num[40,41] )[41,42] =>[43,45] {[46,47] }[47,48] ;[48,49] ([50,51] {[51,52] ...[53,56] ([56,57] name[57,58] )[58,59] }[60,61] =[62,63] num[64,65] )[65,66] =>[67,69] {[70,71] }[71,72] ;[72,73] end=74
```

## parses: tree

```
Program[0,74] sourceType="module"
  body[0]: ExpressionStatement[0,23]
    expression: ArrowFunctionExpression[0,22]
      params: AssignmentPattern[1,15]
        left: ObjectPattern[1,11]
          properties: Property[3,9] kind="init"
            key: Identifier[3,4] name="x"
            value: Identifier[7,8] name="a"
        right: Literal[14,15] value=1 raw="1"
      body: BlockStatement[20,22]
  body[1]: ExpressionStatement[24,49]
    expression: ArrowFunctionExpression[24,48]
      params: AssignmentPattern[25,41]
        left: ObjectPattern[25,37]
          properties: Property[27,35] kind="init"
            key: Identifier[27,28] name="x"
            value: ArrayPattern[30,35]
              elements: Identifier[32,33] name="a"
        right: Literal[40,41] value=1 raw="1"
      body: BlockStatement[46,48]
  body[2]: ExpressionStatement[50,73]
    expression: ArrowFunctionExpression[50,72]
      params: AssignmentPattern[51,65]
        left: ObjectPattern[51,61]
          properties: RestElement[53,59]
            argument: Identifier[57,58] name="a"
        right: Literal[64,65] value=1 raw="1"
      body: BlockStatement[70,72]
```

## parses: errors

```
warning[6,7]:invalid-parenthesized-assignment warning[31,32]:invalid-parenthesized-assignment warning[56,57]:invalid-parenthesized-assignment
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Parenthesized pattern (1:6)
```
