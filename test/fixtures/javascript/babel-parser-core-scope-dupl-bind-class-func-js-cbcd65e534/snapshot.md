## tokenizes: tokens

```
class[0,5] name[6,9] {[10,11] }[11,12] ;[12,13] function[14,22] name[23,26] ([27,28] )[28,29] {[30,31] }[31,32] ;[32,33] end=34
```

## parses: tree

```
Program[0,34] sourceType="module"
  body[0]: ClassDeclaration[0,12]
    id: Identifier[6,9] name="foo"
    body: ClassBody[10,12]
  body[1]: EmptyStatement[12,13]
  body[2]: FunctionDeclaration[14,32]
    id: Identifier[23,26] name="foo"
    body: BlockStatement[30,32]
  body[3]: EmptyStatement[32,33]
```

## parses: errors

```
warning[23,26]:var-redeclaration
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Identifier 'foo' has already been declared (2:9)
```
