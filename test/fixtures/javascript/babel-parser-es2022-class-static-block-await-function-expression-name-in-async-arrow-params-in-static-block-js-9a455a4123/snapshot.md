## tokenizes: tokens

```
name[0,1] =[2,3] class[4,9] {[10,11] name[12,18] {[19,20] name[21,26] ([27,28] name[28,29] =[30,31] function[32,40] name[41,46] ([46,47] )[47,48] {[49,50] }[50,51] )[51,52] =>[53,55] {[56,57] }[57,58] }[59,60] }[61,62] ;[62,63] end=64
```

## parses: tree

```
Program[0,64] sourceType="script"
  body: ExpressionStatement[0,63]
    expression: AssignmentExpression[0,62] operator="="
      left: Identifier[0,1] name="C"
      right: ClassExpression[4,62]
        body: ClassBody[10,62]
          body: StaticBlock[12,60]
            body: ExpressionStatement[21,58]
              expression: ArrowFunctionExpression[21,58] async
                params: AssignmentPattern[28,51]
                  left: Identifier[28,29] name="x"
                  right: FunctionExpression[32,51]
                    id: Identifier[41,46] name="await"
                    body: BlockStatement[49,51]
                body: BlockStatement[56,58]
```

## prints {"mode":"beautify"}: code

```
throws: Cannot use keyword 'await' outside an async function (1:41)
```
