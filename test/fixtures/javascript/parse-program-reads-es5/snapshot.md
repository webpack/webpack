## tokenizes: tokens

```
do[0,2] name[3,4] ([4,5] )[5,6] ;[6,7] while[8,13] ([14,15] name[15,16] )[16,17] ;[17,18] var[19,22] name[23,24] =[25,26] {[27,28] name[29,30] :[30,31] num[32,33] ,[33,34] name[35,36] :[36,37] num[38,39] }[40,41] ;[41,42] end=43
```

## parses: tree

```
Program[0,43] sourceType="module"
  body[0]: DoWhileStatement[0,18]
    body: ExpressionStatement[3,7]
      expression: CallExpression[3,6]
        callee: Identifier[3,4] name="a"
    test: Identifier[15,16] name="b"
  body[1]: VariableDeclaration[19,42] kind="var"
    declarations: VariableDeclarator[23,41]
      id: Identifier[23,24] name="o"
      init: ObjectExpression[27,41]
        properties[0]: Property[29,33] kind="init"
          key: Identifier[29,30] name="d"
          value: Literal[32,33] value=1 raw="1"
        properties[1]: Property[35,39] kind="init"
          key: Identifier[35,36] name="e"
          value: Literal[38,39] value=2 raw="2"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
do{a()}while(b);var o={d:1,e:2};
```

## parses {"entry":"parseProgram","options":{"ecmaVersion":5,"sourceType":"script"},"fields":["childCount"]}: tree

```
Program[0,43] sourceType="script"
  body[0]: DoWhileStatement[0,18]
    body: ExpressionStatement[3,7]
      expression: CallExpression[3,6]
        callee: Identifier[3,4] name="a"
    test: Identifier[15,16] name="b"
  body[1]: VariableDeclaration[19,42] kind="var"
    declarations: VariableDeclarator[23,41]
      id: Identifier[23,24] name="o"
      init: ObjectExpression[27,41]
        properties[0]: Property[29,33] kind="init"
          key: Identifier[29,30] name="d"
          value: Literal[32,33] value=1 raw="1"
        properties[1]: Property[35,39] kind="init"
          key: Identifier[35,36] name="e"
          value: Literal[38,39] value=2 raw="2"
```

## parses {"entry":"parseProgram","options":{"ecmaVersion":5,"sourceType":"script"},"fields":["childCount"]}: fields

```
Program[0,43] childCount=2
  DoWhileStatement[0,18] childCount=2
    ExpressionStatement[3,7] childCount=1
      CallExpression[3,6] childCount=1
        Identifier[3,4] childCount=0
    Identifier[15,16] childCount=0
  VariableDeclaration[19,42] childCount=1
    VariableDeclarator[23,41] childCount=2
      Identifier[23,24] childCount=0
      ObjectExpression[27,41] childCount=2
        Property[29,33] childCount=2
          Identifier[29,30] childCount=0
          Literal[32,33] childCount=0
        Property[35,39] childCount=2
          Identifier[35,36] childCount=0
          Literal[38,39] childCount=0
```
