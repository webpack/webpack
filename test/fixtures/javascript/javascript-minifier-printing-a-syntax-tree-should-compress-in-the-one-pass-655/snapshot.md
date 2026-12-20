## tokenizes: tokens

```
name[0,5] .[5,6] name[6,8] =[8,9] name[9,10] ;[10,11] name[11,12] =[12,13] name[13,18] .[18,19] name[19,21] ([21,22] num[22,23] )[23,24] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body[0]: ExpressionStatement[0,11]
    expression: AssignmentExpression[0,10] operator="="
      left: MemberExpression[0,8]
        object: Identifier[0,5] name="Array"
        property: Identifier[6,8] name="of"
      right: Identifier[9,10] name="f"
  body[1]: ExpressionStatement[11,24]
    expression: AssignmentExpression[11,24] operator="="
      left: Identifier[11,12] name="x"
      right: CallExpression[13,24]
        callee: MemberExpression[13,21]
          object: Identifier[13,18] name="Array"
          property: Identifier[19,21] name="of"
        arguments: Literal[22,23] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
Array.of = f;
x = Array.of(1);
```

## prints {"mode":"minify"}: code

```
Array.of=f;x=Array.of(1);
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
Array.of=f,x=Array.of(1);
```

## prints {"mode":"copy"}: code

```
Array.of=f;x=Array.of(1)
```
