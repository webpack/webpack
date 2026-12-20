## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] class[17,22] name[23,27] {[28,29] }[29,30] var[33,36] name[37,38] =[39,40] class[41,46] name[47,56] {[57,58] }[58,59] ;[59,60] }[61,62] end=63
```

## parses: tree

```
Program[0,63] sourceType="module"
  body: FunctionDeclaration[0,62]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,62]
      body[0]: ClassDeclaration[17,30]
        id: Identifier[23,27] name="eval"
        body: ClassBody[28,30]
      body[1]: VariableDeclaration[33,60] kind="var"
        declarations: VariableDeclarator[37,59]
          id: Identifier[37,38] name="g"
          init: ClassExpression[41,59]
            id: Identifier[47,56] name="arguments"
            body: ClassBody[57,59]
```

## parses: errors

```
warning[23,27]:strict-eval-arguments-binding warning[47,56]:strict-eval-arguments-binding
```

## prints {"mode":"beautify"}: code

```
throws: Binding eval in strict mode (2:8)
```
