## tokenizes: tokens

```
name[0,3] {[4,5] name[6,7] ,[7,8] ...[9,12] name[12,13] ,[13,14] ...[15,18] name[18,19] }[20,21] =[22,23] name[24,27] ;[27,28] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: VariableDeclaration[0,28] kind="let"
    declarations: VariableDeclarator[4,27]
      id: ObjectPattern[4,21]
        properties[0]: Property[6,7] shorthand kind="init"
          key: Identifier[6,7] name="x"
          value: Identifier[6,7] name="x"
        properties[1]: RestElement[9,13]
          argument: Identifier[12,13] name="y"
        properties[2]: RestElement[15,19]
          argument: Identifier[18,19] name="z"
      init: Identifier[24,27] name="obj"
```

## parses: errors

```
warning[13,14]:rest-trailing-comma
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Comma is not permitted after the rest element (1:13)
```
