## tokenizes: tokens

```
name[0,1] =[1,2] ([2,3] ([3,4] )[4,5] =>[5,7] name[7,8] =[8,9] name[9,10] ([10,11] )[11,12] )[12,13] ([13,14] )[14,15] .[15,16] name[16,17] ;[17,18] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: ExpressionStatement[0,18]
    expression: AssignmentExpression[0,17] operator="="
      left: Identifier[0,1] name="x"
      right: MemberExpression[2,17]
        object: CallExpression[2,15]
          callee: ArrowFunctionExpression[3,12] expression
            body: AssignmentExpression[7,12] operator="="
              left: Identifier[7,8] name="a"
              right: CallExpression[9,12]
                callee: Identifier[9,10] name="f"
        property: Identifier[16,17] name="b"
```

## prints {"mode":"beautify"}: code

```
x = (() => a = f())().b;
```

## prints {"mode":"minify"}: code

```
x=(()=>a=f())().b;
```

## prints {"mode":"copy"}: code

```
x=(()=>a=f())().b;
```
