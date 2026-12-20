## tokenizes: tokens

```
name[0,1] =[2,3] regexp[4,9|5,7|8,9]=/re/g +/-[10,11] num[12,15]=10n ;[15,16] if[17,19] ([20,21] name[21,22] )[22,23] {[24,25] name[26,27] ([27,28] num[28,29] ,[29,30] num[31,32] ,[32,33] num[34,35] ,[35,36] num[37,38] ,[38,39] [[40,41] ,[41,42] num[43,44] ][44,45] )[45,46] ;[46,47] }[48,49] end=49
```

## parses: tree

```
Program[0,49] sourceType="module"
  body[0]: ExpressionStatement[0,16]
    expression: AssignmentExpression[0,15] operator="="
      left: Identifier[0,1] name="x"
      right: BinaryExpression[4,15] operator="+"
        left: Literal[4,9] raw="/re/g"
        right: Literal[12,15] value=10n raw="10n"
  body[1]: IfStatement[17,49]
    test: Identifier[21,22] name="y"
    consequent: BlockStatement[24,49]
      body: ExpressionStatement[26,47]
        expression: CallExpression[26,46]
          callee: Identifier[26,27] name="z"
          arguments[0]: Literal[28,29] value=1 raw="1"
          arguments[1]: Literal[31,32] value=2 raw="2"
          arguments[2]: Literal[34,35] value=3 raw="3"
          arguments[3]: Literal[37,38] value=4 raw="4"
          arguments[4]: ArrayExpression[40,45]
            elements[0]: null
            elements[1]: Literal[43,44] value=5 raw="5"
```

## prints {"mode":"beautify"}: code

```
x = /re/g + 10n;
if (y) {
  z(1, 2, 3, 4, [, 5]);
}
```

## prints {"mode":"minify"}: code

```
x=/re/g+10n;if(y){z(1,2,3,4,[,5])}
```

## prints {"mode":"copy"}: code

```
x = /re/g + 10n; if (y) { z(1, 2, 3, 4, [, 5]); }
```
