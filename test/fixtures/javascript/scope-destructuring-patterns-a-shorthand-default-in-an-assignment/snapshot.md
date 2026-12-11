## tokenizes: tokens

```
var[0,3] name[4,5] ;[5,6] ([7,8] {[8,9] name[10,11] }[12,13] =[14,15] name[16,17] )[17,18] ;[18,19] ([20,21] {[21,22] name[23,24] =[25,26] name[27,28] }[29,30] =[31,32] name[33,34] )[34,35] ;[35,36] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body[0]: VariableDeclaration[0,6] kind="var"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="a"
  body[1]: ExpressionStatement[7,19]
    expression: AssignmentExpression[8,17] operator="="
      left: ObjectPattern[8,13]
        properties: Property[10,11] shorthand kind="init"
          key: Identifier[10,11] name="a"
          value: Identifier[10,11] name="a"
      right: Identifier[16,17] name="b"
  body[2]: ExpressionStatement[20,36]
    expression: AssignmentExpression[21,34] operator="="
      left: ObjectPattern[21,30]
        properties: Property[23,28] shorthand kind="init"
          key: Identifier[23,24] name="a"
          value: AssignmentPattern[23,28]
            left: Identifier[23,24] name="a"
            right: Identifier[27,28] name="c"
      right: Identifier[33,34] name="d"
```

## prints {"mode":"beautify"}: code

```
var a;
({ a } = b);
({ a = c } = d);
```

## prints {"mode":"minify"}: code

```
var a;({a}=b);({a=c}=d);
```

## prints {"mode":"copy"}: code

```
var a; ({ a } = b); ({ a = c } = d);
```
