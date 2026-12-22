## tokenizes: tokens

```
if[0,2] ([3,4] typeof[4,10] name[11,17] ==/!=/===/!==[18,21] string[22,33|23,32]="undefined" )[33,34] {[35,36] return[37,43] ;[43,44] }[45,46] name[47,53] .[53,54] name[54,61] =[62,63] num[64,65] ;[65,66] end=66
```

## parses: tree

```
undefined
```

## parses: errors

```
error[37,43]:illegal-return
```

## prints {"mode":"beautify"}: code

```
throws: 'return' outside of function (1:37)
```

## parses {"options":{"sourceType":"auto"}}: tree

```
Program[0,66] sourceType="script"
  body[0]: IfStatement[0,46]
    test: BinaryExpression[4,33] operator="==="
      left: UnaryExpression[4,17] prefix operator="typeof"
        argument: Identifier[11,17] name="window"
      right: Literal[22,33] value="undefined" raw="\"undefined\""
    consequent: BlockStatement[35,46]
      body: ReturnStatement[37,44]
  body[1]: ExpressionStatement[47,66]
    expression: AssignmentExpression[47,65] operator="="
      left: MemberExpression[47,61]
        object: Identifier[47,53] name="module"
        property: Identifier[54,61] name="exports"
      right: Literal[64,65] value=1 raw="1"
```
