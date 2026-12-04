## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] )[17,18] {[19,20] {[23,24] name[29,34] name[35,40] name[41,42] =[43,44] name[45,48] ([48,49] )[49,50] ,[50,51] name[52,53] =[54,55] name[56,59] ([59,60] )[60,61] ;[61,62] }[65,66] {[69,70] name[75,80] name[81,86] name[87,88] =[89,90] name[91,94] ([94,95] )[95,96] ;[96,97] name[102,107] name[108,113] name[114,115] =[116,117] name[118,121] ([121,122] )[122,123] ;[123,124] }[127,128] }[129,130] end=131
```

## parses: tree

```
Program[0,131] sourceType="module"
  body: FunctionDeclaration[0,130] async
    id: Identifier[15,16] name="f"
    body: BlockStatement[19,130]
      body[0]: BlockStatement[23,66]
        body: VariableDeclaration[29,62] kind="await using"
          declarations[0]: VariableDeclarator[41,50]
            id: Identifier[41,42] name="f"
            init: CallExpression[45,50]
              callee: Identifier[45,48] name="foo"
          declarations[1]: VariableDeclarator[52,61]
            id: Identifier[52,53] name="f"
            init: CallExpression[56,61]
              callee: Identifier[56,59] name="foo"
      body[1]: BlockStatement[69,128]
        body[0]: VariableDeclaration[75,97] kind="await using"
          declarations: VariableDeclarator[87,96]
            id: Identifier[87,88] name="g"
            init: CallExpression[91,96]
              callee: Identifier[91,94] name="foo"
        body[1]: VariableDeclaration[102,124] kind="await using"
          declarations: VariableDeclarator[114,123]
            id: Identifier[114,115] name="g"
            init: CallExpression[118,123]
              callee: Identifier[118,121] name="foo"
```

## parses: errors

```
warning[52,53]:var-redeclaration warning[114,115]:var-redeclaration
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Identifier 'f' has already been declared (3:27)
```
