## tokenizes: tokens

```
name[0,1] =[1,2] name[2,16] .[16,17] name[17,21] ([21,22] name[22,23] ,[23,24] name[24,25] )[25,26] +/-[26,27] name[27,38] .[38,39] name[39,43] ([43,44] num[44,45] )[45,46] end=46
```

## parses: tree

```
Program[0,46] sourceType="module"
  body: ExpressionStatement[0,46]
    expression: AssignmentExpression[0,46] operator="="
      left: Identifier[0,1] name="x"
      right: BinaryExpression[2,46] operator="+"
        left: CallExpression[2,26]
          callee: MemberExpression[2,21]
            object: Identifier[2,16] name="hasOwnProperty"
            property: Identifier[17,21] name="call"
          arguments[0]: Identifier[22,23] name="a"
          arguments[1]: Identifier[24,25] name="b"
        right: CallExpression[27,46]
          callee: MemberExpression[27,43]
            object: Identifier[27,38] name="constructor"
            property: Identifier[39,43] name="name"
          arguments: Literal[44,45] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
x = hasOwnProperty.call(a, b) + constructor.name(1);
```

## prints {"mode":"minify"}: code

```
x=hasOwnProperty.call(a,b)+constructor.name(1);
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x=hasOwnProperty.call(a,b)+constructor.name(1);
```

## prints {"mode":"copy"}: code

```
x=hasOwnProperty.call(a,b)+constructor.name(1)
```
