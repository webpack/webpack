## tokenizes: tokens

```
export[0,6] default[7,14] name[15,20] function[21,29] ([30,31] )[31,32] {[33,34] }[34,35] export[36,42] default[43,50] class[51,56] {[57,58] }[58,59] end=59
```

## parses: tree

```
Program[0,59] sourceType="module"
  body[0]: ExportDefaultDeclaration[0,35]
    declaration: FunctionDeclaration[15,35] async
      body: BlockStatement[33,35]
  body[1]: ExportDefaultDeclaration[36,59]
    declaration: ClassDeclaration[51,59]
      body: ClassBody[57,59]
```

## parses: errors

```
warning[43,50]:duplicate-default-export
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
throws: Duplicate export 'default' (1:43)
```
