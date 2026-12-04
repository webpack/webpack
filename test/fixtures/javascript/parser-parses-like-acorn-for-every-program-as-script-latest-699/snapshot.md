## tokenizes: tokens

```
name[0,3] {[4,5] ...[6,9] name[9,10] ,[10,11] name[12,13] }[14,15] =[16,17] name[18,19] ;[19,20] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body: VariableDeclaration[0,20] kind="let"
    declarations: VariableDeclarator[4,19]
      id: ObjectPattern[4,15]
        properties[0]: RestElement[6,10]
          argument: Identifier[9,10] name="a"
        properties[1]: Property[12,13] shorthand kind="init"
          key: Identifier[12,13] name="b"
          value: Identifier[12,13] name="b"
      init: Identifier[18,19] name="c"
```

## parses: errors

```
warning[10,11]:rest-trailing-comma
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Comma is not permitted after the rest element (1:10)
```
