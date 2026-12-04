## tokenizes: tokens

```
export[0,6] function[7,15] name[16,19] ([19,20] )[20,21] {[22,23] }[23,24] ;[24,25] export[26,32] const[33,38] [[39,40] name[40,43] ][43,44] =[45,46] name[47,50] ;[50,51] end=52
```

## parses: tree

```
Program[0,52] sourceType="module"
  body[0]: ExportNamedDeclaration[0,24]
    declaration: FunctionDeclaration[7,24]
      id: Identifier[16,19] name="foo"
      body: BlockStatement[22,24]
  body[1]: EmptyStatement[24,25]
  body[2]: ExportNamedDeclaration[26,51]
    declaration: VariableDeclaration[33,51] kind="const"
      declarations: VariableDeclarator[39,50]
        id: ArrayPattern[39,44]
          elements: Identifier[40,43] name="foo"
        init: Identifier[47,50] name="bar"
```

## parses: errors

```
warning[40,43]:var-redeclaration warning[40,43]:duplicate-export
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
throws: Identifier 'foo' has already been declared (2:14)
```
