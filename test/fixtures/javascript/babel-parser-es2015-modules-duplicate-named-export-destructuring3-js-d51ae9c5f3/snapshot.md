## tokenizes: tokens

```
export[0,6] const[7,12] {[13,14] name[15,18] }[19,20] =[21,22] name[23,26] ;[26,27] export[28,34] function[35,43] name[44,47] ([47,48] )[48,49] {[50,51] }[51,52] ;[52,53] end=54
```

## parses: tree

```
Program[0,54] sourceType="module"
  body[0]: ExportNamedDeclaration[0,27]
    declaration: VariableDeclaration[7,27] kind="const"
      declarations: VariableDeclarator[13,26]
        id: ObjectPattern[13,20]
          properties: Property[15,18] shorthand kind="init"
            key: Identifier[15,18] name="foo"
            value: Identifier[15,18] name="foo"
        init: Identifier[23,26] name="bar"
  body[1]: ExportNamedDeclaration[28,52]
    declaration: FunctionDeclaration[35,52]
      id: Identifier[44,47] name="foo"
      body: BlockStatement[50,52]
  body[2]: EmptyStatement[52,53]
```

## parses: errors

```
warning[44,47]:var-redeclaration warning[44,47]:duplicate-export
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
throws: Identifier 'foo' has already been declared (2:16)
```
