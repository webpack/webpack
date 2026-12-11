## tokenizes: tokens

```
name[0,1] =[2,3] name[4,9] ([10,11] )[11,12] =>[13,15] {[16,17] }[17,18] regexp[19,23|20,21|22,23]=/=/g .[23,24] name[24,28] ([28,29] name[29,30] )[30,31] ;[31,32] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body[0]: ExpressionStatement[0,18]
    expression: AssignmentExpression[0,18] operator="="
      left: Identifier[0,1] name="x"
      right: ArrowFunctionExpression[4,18] async
        body: BlockStatement[16,18]
  body[1]: ExpressionStatement[19,32]
    expression: CallExpression[19,31]
      callee: MemberExpression[19,28]
        object: Literal[19,23] raw="/=/g"
        property: Identifier[24,28] name="test"
      arguments: Identifier[29,30] name="y"
```

## prints {"mode":"beautify"}: code

```
x = async () => {};
/=/g.test(y);
```

## prints {"mode":"minify"}: code

```
x=async()=>{};/=/g.test(y);
```

## prints {"mode":"copy"}: code

```
x = async () => {}
/=/g.test(y);

```
