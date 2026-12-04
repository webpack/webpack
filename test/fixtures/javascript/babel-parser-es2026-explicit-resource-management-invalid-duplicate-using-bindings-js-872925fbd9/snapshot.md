## tokenizes: tokens

```
{[0,1] name[4,9] name[10,11] =[12,13] name[14,17] ([17,18] )[18,19] ,[19,20] name[21,22] =[23,24] name[25,28] ([28,29] )[29,30] ;[30,31] }[32,33] {[34,35] name[38,43] name[44,45] =[46,47] name[48,51] ([51,52] )[52,53] ;[53,54] name[57,62] name[63,64] =[65,66] name[67,70] ([70,71] )[71,72] ;[72,73] }[74,75] end=76
```

## parses: tree

```
Program[0,76] sourceType="module"
  body[0]: BlockStatement[0,33]
    body: VariableDeclaration[4,31] kind="using"
      declarations[0]: VariableDeclarator[10,19]
        id: Identifier[10,11] name="f"
        init: CallExpression[14,19]
          callee: Identifier[14,17] name="foo"
      declarations[1]: VariableDeclarator[21,30]
        id: Identifier[21,22] name="f"
        init: CallExpression[25,30]
          callee: Identifier[25,28] name="foo"
  body[1]: BlockStatement[34,75]
    body[0]: VariableDeclaration[38,54] kind="using"
      declarations: VariableDeclarator[44,53]
        id: Identifier[44,45] name="g"
        init: CallExpression[48,53]
          callee: Identifier[48,51] name="foo"
    body[1]: VariableDeclaration[57,73] kind="using"
      declarations: VariableDeclarator[63,72]
        id: Identifier[63,64] name="g"
        init: CallExpression[67,72]
          callee: Identifier[67,70] name="foo"
```

## parses: errors

```
warning[21,22]:var-redeclaration warning[63,64]:var-redeclaration
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Identifier 'f' has already been declared (2:19)
```
