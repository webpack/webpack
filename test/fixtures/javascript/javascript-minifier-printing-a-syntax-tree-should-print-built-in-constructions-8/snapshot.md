## tokenizes: tokens

```
name[0,6] .[6,7] name[7,12] =[12,13] name[13,14] ;[14,15] name[15,16] =[16,17] [[17,18] name[18,23] ([23,24] num[24,25] ,[25,26] num[26,27] )[27,28] ,[28,29] name[29,34] ([34,35] num[35,36] )[36,37] ][37,38] end=38
```

## parses: tree

```
Program[0,38] sourceType="module"
  body[0]: ExpressionStatement[0,15]
    expression: AssignmentExpression[0,14] operator="="
      left: MemberExpression[0,12]
        object: Identifier[0,6] name="window"
        property: Identifier[7,12] name="Array"
      right: Identifier[13,14] name="f"
  body[1]: ExpressionStatement[15,38]
    expression: AssignmentExpression[15,38] operator="="
      left: Identifier[15,16] name="x"
      right: ArrayExpression[17,38]
        elements[0]: CallExpression[18,28]
          callee: Identifier[18,23] name="Array"
          arguments[0]: Literal[24,25] value=1 raw="1"
          arguments[1]: Literal[26,27] value=2 raw="2"
        elements[1]: CallExpression[29,37]
          callee: Identifier[29,34] name="Array"
          arguments: Literal[35,36] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
window.Array = f;
x = [Array(1, 2), Array(0)];
```

## prints {"mode":"minify"}: code

```
window.Array=f;x=[Array(1,2),Array(0)];
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
window.Array=f,x=[Array(1,2),Array(0)];
```

## prints {"mode":"copy"}: code

```
window.Array=f;x=[Array(1,2),Array(0)]
```
