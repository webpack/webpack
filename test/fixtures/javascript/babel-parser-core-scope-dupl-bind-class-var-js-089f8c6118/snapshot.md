## tokenizes: tokens

```
class[0,5] name[6,9] {[10,11] }[11,12] ;[12,13] var[14,17] name[18,21] ;[21,22] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body[0]: ClassDeclaration[0,12]
    id: Identifier[6,9] name="foo"
    body: ClassBody[10,12]
  body[1]: EmptyStatement[12,13]
  body[2]: VariableDeclaration[14,22] kind="var"
    declarations: VariableDeclarator[18,21]
      id: Identifier[18,21] name="foo"
```

## parses: errors

```
warning[18,21]:var-redeclaration
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Identifier 'foo' has already been declared (2:4)
```
