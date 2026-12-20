## tokenizes: tokens

```
!/~[0,1] function[1,9] ([9,10] )[10,11] {[11,12] name[12,15] name[16,17] =[17,18] ([18,19] name[19,26] .[26,27] name[27,30] ([30,31] num[31,32] )[32,33] ,[33,34] num[34,35] )[35,36] ;[36,37] name[37,44] .[44,45] name[45,48] ([48,49] name[49,50] ,[50,51] name[51,52] )[52,53] }[53,54] ([54,55] )[55,56] end=56
```

## parses: tree

```
Program[0,56] sourceType="module"
  body: ExpressionStatement[0,56]
    expression: UnaryExpression[0,56] prefix operator="!"
      argument: CallExpression[1,56]
        callee: FunctionExpression[1,54]
          body: BlockStatement[11,54]
            body[0]: VariableDeclaration[12,37] kind="let"
              declarations: VariableDeclarator[16,36]
                id: Identifier[16,17] name="r"
                init: SequenceExpression[19,35]
                  expressions[0]: CallExpression[19,33]
                    callee: MemberExpression[19,30]
                      object: Identifier[19,26] name="console"
                      property: Identifier[27,30] name="log"
                    arguments: Literal[31,32] value=1 raw="1"
                  expressions[1]: Literal[34,35] value=1 raw="1"
            body[1]: ExpressionStatement[37,53]
              expression: CallExpression[37,53]
                callee: MemberExpression[37,48]
                  object: Identifier[37,44] name="console"
                  property: Identifier[45,48] name="log"
                arguments[0]: Identifier[49,50] name="r"
                arguments[1]: Identifier[51,52] name="r"
```

## prints {"mode":"beautify"}: code

```
!function () {
  let r = (console.log(1), 1);
  console.log(r, r);
}();
```

## prints {"mode":"minify"}: code

```
!function(){let r=(console.log(1),1);console.log(r,r)}();
```

## prints {"mode":"minify","compress":{},"mangle":{"toplevel":false}}: code

```
console.log(1),console.log(1,1);
```

## prints {"mode":"copy"}: code

```
!function(){let r=(console.log(1),1);console.log(r,r)}()
```
