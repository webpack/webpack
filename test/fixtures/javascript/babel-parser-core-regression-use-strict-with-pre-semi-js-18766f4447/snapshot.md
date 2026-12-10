## tokenizes: tokens

```
function[0,8] name[9,10] ([11,12] [[12,13] name[13,14] ][14,15] =[16,17] [[18,19] ][19,20] )[20,21] {[22,23] ;[25,26] string[27,39|28,38]="use strict" ;[39,40] with[41,45] ([46,47] {[47,48] }[48,49] )[49,50] {[51,52] }[52,53] }[54,55] end=56
```

## parses: tree

```
Program[0,56] sourceType="script"
  body: FunctionDeclaration[0,55]
    id: Identifier[9,10] name="a"
    params: AssignmentPattern[12,20]
      left: ArrayPattern[12,15]
        elements: Identifier[13,14] name="a"
      right: ArrayExpression[18,20]
    body: BlockStatement[22,55]
      body[0]: EmptyStatement[25,26]
      body[1]: ExpressionStatement[27,40]
        expression: Literal[27,39] value="use strict" raw="'use strict'"
      body[2]: WithStatement[41,53]
        object: ObjectExpression[47,49]
        body: BlockStatement[51,53]
```

## prints {"mode":"beautify"}: code

```
throws: 'with' in strict mode (2:17)
```
