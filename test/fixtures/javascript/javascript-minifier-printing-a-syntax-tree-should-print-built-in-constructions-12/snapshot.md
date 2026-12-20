## tokenizes: tokens

```
name[0,1] =[1,2] [[2,3] name[3,9] ([9,10] name[10,11] )[11,12] ,[12,13] name[13,19] ?.[19,21] ([21,22] )[22,23] ,[23,24] name[24,30] .[30,31] name[31,37] ([37,38] )[38,39] ,[39,40] new[40,43] ([43,44] name[44,50] ([50,51] )[51,52] )[52,53] ][53,54] end=54
```

## parses: tree

```
Program[0,54] sourceType="module"
  body: ExpressionStatement[0,54]
    expression: AssignmentExpression[0,54] operator="="
      left: Identifier[0,1] name="x"
      right: ArrayExpression[2,54]
        elements[0]: CallExpression[3,12]
          callee: Identifier[3,9] name="Object"
          arguments: Identifier[10,11] name="a"
        elements[1]: ChainExpression[13,23]
          expression: CallExpression[13,23] optional
            callee: Identifier[13,19] name="Object"
        elements[2]: CallExpression[24,39]
          callee: MemberExpression[24,37]
            object: Identifier[24,30] name="window"
            property: Identifier[31,37] name="Object"
        elements[3]: NewExpression[40,53]
          callee: CallExpression[44,52]
            callee: Identifier[44,50] name="Object"
```

## prints {"mode":"beautify"}: code

```
x = [Object(a), Object?.(), window.Object(), new (Object())()];
```

## prints {"mode":"minify"}: code

```
x=[Object(a),Object?.(),window.Object(),new(Object())];
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x=[Object(a),Object?.(),window.Object(),new{}];
```

## prints {"mode":"copy"}: code

```
x=[Object(a),Object?.(),window.Object(),new(Object())]
```
