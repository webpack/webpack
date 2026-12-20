## tokenizes: tokens

```
name[0,1] =[1,2] ([2,3] num[3,4] ?[4,5] num[5,6] :[6,7] num[7,8] )[8,9] ||[9,11] num[11,12] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: ExpressionStatement[0,12]
    expression: AssignmentExpression[0,12] operator="="
      left: Identifier[0,1] name="x"
      right: LogicalExpression[2,12] operator="||"
        left: ConditionalExpression[3,8]
          test: Literal[3,4] value=1 raw="1"
          consequent: Literal[5,6] value=2 raw="2"
          alternate: Literal[7,8] value=0 raw="0"
        right: Literal[11,12] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
x = (1 ? 2 : 0) || 3;
```

## prints {"mode":"minify"}: code

```
x=(1?2:0)||3;
```

## prints {"mode":"minify","compress":{"dead_code":false},"mangle":{"toplevel":false}}: code

```
x=(1?2:0)||3;
```

## prints {"mode":"copy"}: code

```
x=(1?2:0)||3

```
