## tokenizes: tokens

```
class[0,5] name[6,9] {[10,11] }[11,12] ;[12,13] const[14,19] name[20,23] =[24,25] num[26,27] ;[27,28] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body[0]: ClassDeclaration[0,12]
    id: Identifier[6,9] name="foo"
    body: ClassBody[10,12]
  body[1]: EmptyStatement[12,13]
  body[2]: VariableDeclaration[14,28] kind="const"
    declarations: VariableDeclarator[20,27]
      id: Identifier[20,23] name="foo"
      init: Literal[26,27] value=1 raw="1"
```

## parses: errors

```
warning[20,23]:var-redeclaration
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Identifier 'foo' has already been declared (2:6)
```
