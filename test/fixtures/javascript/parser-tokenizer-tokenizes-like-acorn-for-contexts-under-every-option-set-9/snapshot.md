## tokenizes: tokens

```
if[0,2] ([3,4] name[4,5] )[5,6] {[7,8] }[8,9] else[10,14] function[15,23] name[24,25] ([25,26] )[26,27] {[28,29] }[29,30] regexp[31,35|32,34]=/re/ end=35
```

## parses: tree

```
Program[0,35] sourceType="script"
  body[0]: IfStatement[0,30]
    test: Identifier[4,5] name="a"
    consequent: BlockStatement[7,9]
    alternate: FunctionDeclaration[15,30]
      id: Identifier[24,25] name="f"
      body: BlockStatement[28,30]
  body[1]: ExpressionStatement[31,35]
    expression: Literal[31,35] raw="/re/"
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (1:15)
```
