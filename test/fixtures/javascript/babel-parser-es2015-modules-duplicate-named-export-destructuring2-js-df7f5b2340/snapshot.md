## tokenizes: tokens

```
export[0,6] function[7,15] name[16,19] ([19,20] )[20,21] {[22,23] }[23,24] ;[24,25] export[26,32] const[33,38] {[39,40] name[41,44] }[45,46] =[47,48] name[49,52] ;[52,53] end=54
```

## parses: tree

```
Program[0,54] sourceType="module"
  body[0]: ExportNamedDeclaration[0,24]
    declaration: FunctionDeclaration[7,24]
      id: Identifier[16,19] name="foo"
      body: BlockStatement[22,24]
  body[1]: EmptyStatement[24,25]
  body[2]: ExportNamedDeclaration[26,53]
    declaration: VariableDeclaration[33,53] kind="const"
      declarations: VariableDeclarator[39,52]
        id: ObjectPattern[39,46]
          properties: Property[41,44] shorthand kind="init"
            key: Identifier[41,44] name="foo"
            value: Identifier[41,44] name="foo"
        init: Identifier[49,52] name="bar"
```

## parses: errors

```
warning[41,44]:var-redeclaration warning[41,44]:duplicate-export
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
throws: Identifier 'foo' has already been declared (2:15)
```
