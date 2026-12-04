## tokenizes: tokens

```
class[0,5] name[6,9] {[10,11] }[11,12] ;[12,13] class[14,19] name[20,23] {[24,25] }[25,26] ;[26,27] end=28
```

## parses: tree

```
Program[0,28] sourceType="module"
  body[0]: ClassDeclaration[0,12]
    id: Identifier[6,9] name="foo"
    body: ClassBody[10,12]
  body[1]: EmptyStatement[12,13]
  body[2]: ClassDeclaration[14,26]
    id: Identifier[20,23] name="foo"
    body: ClassBody[24,26]
  body[3]: EmptyStatement[26,27]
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
