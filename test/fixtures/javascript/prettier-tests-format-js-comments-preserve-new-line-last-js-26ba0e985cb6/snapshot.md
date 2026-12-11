## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] name[17,18] comment[21,41|23,39|21,23]/* }[42,43] function[45,53] name[54,55] ([55,56] )[56,57] {[58,59] name[62,63] comment[67,87|69,85|67,69]/* }[88,89] function[91,99] name[100,104] ([104,105] )[105,106] {[107,108] comment[111,122|113,122|111,113]// name[125,130] ([130,131] )[131,132] comment[136,147|138,147|136,138]// name[150,155] ([155,156] )[156,157] comment[161,192|163,192|161,163]// comment[195,205|197,205|195,197]// }[206,207] end=208
```

## parses: tree

```
Program[0,208] sourceType="script"
  body[0]: FunctionDeclaration[0,43]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,43]
      body: ExpressionStatement[17,18]
        expression: Identifier[17,18] name="a"
  body[1]: FunctionDeclaration[45,89]
    id: Identifier[54,55] name="f"
    body: BlockStatement[58,89]
      body: ExpressionStatement[62,63]
        expression: Identifier[62,63] name="a"
  body[2]: FunctionDeclaration[91,207]
    id: Identifier[100,104] name="name"
    body: BlockStatement[107,207]
      body[0]: ExpressionStatement[125,132]
        expression: CallExpression[125,132]
          callee: Identifier[125,130] name="func1"
      body[1]: ExpressionStatement[150,157]
        expression: CallExpression[150,157]
          callee: Identifier[150,155] name="func2"
```

## prints {"mode":"beautify"}: code

```
throws: Identifier 'f' has already been declared (6:9)
```
