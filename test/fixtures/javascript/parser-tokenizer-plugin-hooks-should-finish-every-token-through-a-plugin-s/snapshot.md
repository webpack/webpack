## tokenizes: tokens

```
name[0,1] ([1,2] name[2,3] ,[3,4] [[5,6] name[6,7] ][7,8] )[8,9] ;[9,10] {[11,12] name[13,14] :[14,15] name[16,17] }[18,19] name[20,21] =[22,23] name[24,25] .[25,26] name[26,27] ;[27,28] end=28
```

## parses: tree

```
Program[0,28] sourceType="module"
  body[0]: ExpressionStatement[0,10]
    expression: CallExpression[0,9]
      callee: Identifier[0,1] name="f"
      arguments[0]: Identifier[2,3] name="a"
      arguments[1]: ArrayExpression[5,8]
        elements: Identifier[6,7] name="b"
  body[1]: BlockStatement[11,19]
    body: LabeledStatement[13,17]
      label: Identifier[13,14] name="c"
      body: ExpressionStatement[16,17]
        expression: Identifier[16,17] name="d"
  body[2]: ExpressionStatement[20,28]
    expression: AssignmentExpression[20,27] operator="="
      left: Identifier[20,21] name="x"
      right: MemberExpression[24,27]
        object: Identifier[24,25] name="y"
        property: Identifier[26,27] name="z"
```

## prints {"mode":"beautify"}: code

```
f(a, [b]);
{
  c: d;
}
x = y.z;
```

## prints {"mode":"minify"}: code

```
f(a,[b]);{c:d}x=y.z;
```

## prints {"mode":"copy"}: code

```
f(a, [b]); { c: d } x = y.z;
```
