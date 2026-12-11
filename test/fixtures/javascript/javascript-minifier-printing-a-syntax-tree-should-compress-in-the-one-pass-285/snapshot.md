## tokenizes: tokens

```
name[0,1] =[1,2] name[2,3] =>[3,5] {[5,6] name[6,7] ([7,8] )[8,9] ;[9,10] return[10,16] name[17,18] }[18,19] ;[19,20] name[20,21] ([21,22] ([22,23] num[23,24] ,[24,25] name[25,26] )[26,27] .[27,28] name[28,29] )[29,30] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body[0]: ExpressionStatement[0,20]
    expression: AssignmentExpression[0,19] operator="="
      left: Identifier[0,1] name="f"
      right: ArrowFunctionExpression[2,19]
        params: Identifier[2,3] name="x"
        body: BlockStatement[5,19]
          body[0]: ExpressionStatement[6,10]
            expression: CallExpression[6,9]
              callee: Identifier[6,7] name="a"
          body[1]: ReturnStatement[10,18]
            argument: Identifier[17,18] name="b"
  body[1]: ExpressionStatement[20,30]
    expression: CallExpression[20,30]
      callee: Identifier[20,21] name="g"
      arguments: MemberExpression[22,29]
        object: SequenceExpression[23,26]
          expressions[0]: Literal[23,24] value=0 raw="0"
          expressions[1]: Identifier[25,26] name="a"
        property: Identifier[28,29] name="b"
```

## prints {"mode":"beautify"}: code

```
f =
  x => {
    a();
    return b;
  };
g((0, a).b);
```

## prints {"mode":"minify"}: code

```
f=x=>{a();return b};g((0,a).b);
```

## prints {"mode":"minify","compress":false,"mangle":{"toplevel":false}}: code

```
f=r=>{a();return b};g((0,a).b);
```

## prints {"mode":"copy"}: code

```
f=x=>{a();return b};g((0,a).b)
```
