## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] privateId[12,14|13,14]="x" ;[14,15] name[18,22] ([22,23] )[23,24] {[25,26] var[31,34] name[35,39] =[40,41] name[42,45] .[45,46] privateId[46,51|47,51]="priv" ;[51,52] }[55,56] }[57,58] end=59
```

## parses: tree

```
Program[0,59] sourceType="module"
  body: ClassDeclaration[0,58]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,58]
      body[0]: PropertyDefinition[12,15]
        key: PrivateIdentifier[12,14] name="x"
      body[1]: MethodDefinition[18,56] kind="method"
        key: Identifier[18,22] name="meth"
        value: FunctionExpression[22,56]
          body: BlockStatement[25,56]
            body: VariableDeclaration[31,52] kind="var"
              declarations: VariableDeclarator[35,51]
                id: Identifier[35,39] name="prop"
                init: MemberExpression[42,51]
                  object: Identifier[42,45] name="foo"
                  property: PrivateIdentifier[46,51] name="priv"
```

## parses: errors

```
warning[46,51]:invalid-private-field-resolution
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Private field '#priv' must be declared in an enclosing class (4:19)
```
