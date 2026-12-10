## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] string[15,28|16,27]="use\nstrict" ;[28,29] with[30,34] ([35,36] name[36,37] )[37,38] ;[38,39] }[40,41] ([41,42] )[42,43] )[43,44] end=45
```

## parses: tree

```
Program[0,45] sourceType="script"
  body: ExpressionStatement[0,44]
    expression: CallExpression[1,43]
      callee: FunctionExpression[1,41]
        body: BlockStatement[13,41]
          body[0]: ExpressionStatement[15,29] directive="use\\nstrict"
            expression: Literal[15,28] value="use\nstrict" raw="'use\\nstrict'"
          body[1]: WithStatement[30,39]
            object: Identifier[36,37] name="i"
            body: EmptyStatement[38,39]
```

## prints {"mode":"beautify"}: code

```
throws: 'with' in strict mode (1:30)
```
