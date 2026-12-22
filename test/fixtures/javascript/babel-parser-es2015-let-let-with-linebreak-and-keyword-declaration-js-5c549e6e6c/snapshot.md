## tokenizes: tokens

```
name[0,3] function[4,12] name[13,14] ([14,15] )[15,16] {[17,18] }[18,19] name[20,23] class[24,29] name[30,31] {[32,33] }[33,34] name[35,38] var[39,42] name[43,44] ;[44,45] name[46,49] while[50,55] ([56,57] num[57,58] )[58,59] ;[59,60] end=61
```

## parses: tree

```
Program[0,61] sourceType="script"
  body[0]: ExpressionStatement[0,3]
    expression: Identifier[0,3] name="let"
  body[1]: FunctionDeclaration[4,19]
    id: Identifier[13,14] name="f"
    body: BlockStatement[17,19]
  body[2]: ExpressionStatement[20,23]
    expression: Identifier[20,23] name="let"
  body[3]: ClassDeclaration[24,34]
    id: Identifier[30,31] name="C"
    body: ClassBody[32,34]
  body[4]: ExpressionStatement[35,38]
    expression: Identifier[35,38] name="let"
  body[5]: VariableDeclaration[39,45] kind="var"
    declarations: VariableDeclarator[43,44]
      id: Identifier[43,44] name="y"
  body[6]: ExpressionStatement[46,49]
    expression: Identifier[46,49] name="let"
  body[7]: WhileStatement[50,60]
    test: Literal[57,58] value=0 raw="0"
    body: EmptyStatement[59,60]
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'let' is reserved (1:0)
```
