## tokenizes: tokens

```
name[0,5] .[5,6] name[6,15] .[15,16] name[16,22] =[22,23] name[23,24] ;[24,25] name[25,26] =[26,27] [[27,28] num[28,29] ][29,30] .[30,31] name[31,37] ([37,38] num[38,39] )[39,40] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body[0]: ExpressionStatement[0,25]
    expression: AssignmentExpression[0,24] operator="="
      left: MemberExpression[0,22]
        object: MemberExpression[0,15]
          object: Identifier[0,5] name="Array"
          property: Identifier[6,15] name="prototype"
        property: Identifier[16,22] name="concat"
      right: Identifier[23,24] name="f"
  body[1]: ExpressionStatement[25,40]
    expression: AssignmentExpression[25,40] operator="="
      left: Identifier[25,26] name="x"
      right: CallExpression[27,40]
        callee: MemberExpression[27,37]
          object: ArrayExpression[27,30]
            elements: Literal[28,29] value=1 raw="1"
          property: Identifier[31,37] name="concat"
        arguments: Literal[38,39] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
Array.prototype.concat = f;
x = [1].concat(2);
```

## prints {"mode":"minify"}: code

```
Array.prototype.concat=f;x=[1].concat(2);
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
Array.prototype.concat=f,x=[1].concat(2);
```

## prints {"mode":"copy"}: code

```
Array.prototype.concat=f;x=[1].concat(2)
```
