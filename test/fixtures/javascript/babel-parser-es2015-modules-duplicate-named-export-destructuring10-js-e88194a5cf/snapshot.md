## tokenizes: tokens

```
export[0,6] function[7,15] name[16,19] ([19,20] )[20,21] {[22,23] }[23,24] ;[24,25] export[26,32] const[33,38] {[39,40] name[41,42] :[42,43] [[44,45] {[45,46] name[46,49] }[49,50] ][50,51] }[52,53] =[54,55] name[56,59] ;[59,60] end=61
```

## parses: tree

```
Program[0,61] sourceType="module"
  body[0]: ExportNamedDeclaration[0,24]
    declaration: FunctionDeclaration[7,24]
      id: Identifier[16,19] name="foo"
      body: BlockStatement[22,24]
  body[1]: EmptyStatement[24,25]
  body[2]: ExportNamedDeclaration[26,60]
    declaration: VariableDeclaration[33,60] kind="const"
      declarations: VariableDeclarator[39,59]
        id: ObjectPattern[39,53]
          properties: Property[41,51] kind="init"
            key: Identifier[41,42] name="a"
            value: ArrayPattern[44,51]
              elements: ObjectPattern[45,50]
                properties: Property[46,49] shorthand kind="init"
                  key: Identifier[46,49] name="foo"
                  value: Identifier[46,49] name="foo"
        init: Identifier[56,59] name="bar"
```

## parses: errors

```
warning[46,49]:var-redeclaration warning[46,49]:duplicate-export
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
throws: Identifier 'foo' has already been declared (2:20)
```
