## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] string[15,30|16,29]="use strict" ;[30,31] with[32,36] ([37,38] name[38,39] )[39,40] ;[40,41] }[42,43] ([43,44] )[44,45] )[45,46] end=47
```

## parses: tree

```
Program[0,47] sourceType="script"
  body: ExpressionStatement[0,46]
    expression: CallExpression[1,45]
      callee: FunctionExpression[1,43]
        body: BlockStatement[13,43]
          body[0]: ExpressionStatement[15,31] directive="use\\x20strict"
            expression: Literal[15,30] value="use strict" raw="'use\\x20strict'"
          body[1]: WithStatement[32,41]
            object: Identifier[38,39] name="i"
            body: EmptyStatement[40,41]
```

## prints {"mode":"beautify"}: code

```
throws: 'with' in strict mode (1:32)
```
