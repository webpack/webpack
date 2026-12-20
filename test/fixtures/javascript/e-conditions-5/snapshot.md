## tokenizes: tokens

```
with[0,4] ([5,6] name[6,7] )[7,8] name[9,10] =[11,12] name[13,14] ==/!=/===/!==[15,18] num[19,20] ||[21,23] name[24,25] ==/!=/===/!==[26,29] null[30,34] ||[35,37] name[38,39] ==/!=/===/!==[40,43] void[44,48] num[49,50] ,[50,51] name[52,53] ?[54,55] name[56,57] :[58,59] name[60,61] ;[61,62] end=63
```

## parses: tree

```
Program[0,63] sourceType="script"
  body: WithStatement[0,62]
    object: Identifier[6,7] name="o"
    body: ExpressionStatement[9,62]
      expression: SequenceExpression[9,61]
        expressions[0]: AssignmentExpression[9,50] operator="="
          left: Identifier[9,10] name="v"
          right: LogicalExpression[13,50] operator="||"
            left: LogicalExpression[13,34] operator="||"
              left: BinaryExpression[13,20] operator="==="
                left: Identifier[13,14] name="a"
                right: Literal[19,20] value=1 raw="1"
              right: BinaryExpression[24,34] operator="==="
                left: Identifier[24,25] name="a"
                right: Literal[30,34] raw="null"
            right: BinaryExpression[38,50] operator="==="
              left: Identifier[38,39] name="a"
              right: UnaryExpression[44,50] prefix operator="void"
                argument: Literal[49,50] value=0 raw="0"
        expressions[1]: ConditionalExpression[52,61]
          test: Identifier[52,53] name="a"
          consequent: Identifier[56,57] name="b"
          alternate: Identifier[60,61] name="a"
```

## prints {"mode":"beautify"}: code

```
throws: 'with' in strict mode (1:0)
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
with(o)v=a===1||a===null||a===void 0,a?b:a;
```
