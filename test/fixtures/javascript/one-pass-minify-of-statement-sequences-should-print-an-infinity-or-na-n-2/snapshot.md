## tokenizes: tokens

```
name[0,1] =[2,3] [[4,5] num[6,7] /[8,9] num[10,11] ,[11,12] +/-[13,14] num[14,15] /[16,17] num[18,19] ,[19,20] name[21,22] /[23,24] ([25,26] num[26,27] /[28,29] num[30,31] )[31,32] ,[32,33] {[34,35] [[35,36] num[36,37] /[38,39] num[40,41] ][41,42] :[42,43] num[44,45] }[45,46] ,[46,47] name[48,56] ,[56,57] num[58,59] *[60,61] string[62,65|63,64]="a" ,[65,66] num[67,68] /[69,70] num[71,72] *[73,74] num[75,76] ][77,78] ;[78,79] end=79
```

## parses: tree

```
Program[0,79] sourceType="module"
  body: ExpressionStatement[0,79]
    expression: AssignmentExpression[0,78] operator="="
      left: Identifier[0,1] name="x"
      right: ArrayExpression[4,78]
        elements[0]: BinaryExpression[6,11] operator="/"
          left: Literal[6,7] value=1 raw="1"
          right: Literal[10,11] value=0 raw="0"
        elements[1]: BinaryExpression[13,19] operator="/"
          left: UnaryExpression[13,15] prefix operator="-"
            argument: Literal[14,15] value=1 raw="1"
          right: Literal[18,19] value=0 raw="0"
        elements[2]: BinaryExpression[21,32] operator="/"
          left: Identifier[21,22] name="a"
          right: BinaryExpression[26,31] operator="/"
            left: Literal[26,27] value=1 raw="1"
            right: Literal[30,31] value=0 raw="0"
        elements[3]: ObjectExpression[34,46]
          properties: Property[35,45] computed kind="init"
            key: BinaryExpression[36,41] operator="/"
              left: Literal[36,37] value=1 raw="1"
              right: Literal[40,41] value=0 raw="0"
            value: Literal[44,45] value=1 raw="1"
        elements[4]: Identifier[48,56] name="Infinity"
        elements[5]: BinaryExpression[58,65] operator="*"
          left: Literal[58,59] value=2 raw="2"
          right: Literal[62,65] value="a" raw="\"a\""
        elements[6]: BinaryExpression[67,76] operator="*"
          left: BinaryExpression[67,72] operator="/"
            left: Literal[67,68] value=3 raw="3"
            right: Literal[71,72] value=0 raw="0"
          right: Literal[75,76] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
x = [1 / 0, -1 / 0, a / (1 / 0), { [1 / 0]: 1 }, Infinity, 2 * "a", 3 / 0 * 2];
```

## prints {"mode":"minify"}: code

```
x=[1/0,-1/0,a/(1/0),{[1/0]:1},Infinity,2*"a",3/0*2];
```

## prints {"mode":"copy"}: code

```
x = [ 1 / 0, -1 / 0, a / (1 / 0), {[1 / 0]: 1}, Infinity, 2 * "a", 3 / 0 * 2 ];
```
