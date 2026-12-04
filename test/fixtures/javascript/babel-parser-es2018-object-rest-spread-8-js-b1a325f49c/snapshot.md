## tokenizes: tokens

```
name[0,3] {[4,5] name[6,7] ,[7,8] name[9,10] ,[10,11] ...[12,15] name[15,16] ,[16,17] }[18,19] =[20,21] name[22,25] ;[25,26] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: VariableDeclaration[0,26] kind="let"
    declarations: VariableDeclarator[4,25]
      id: ObjectPattern[4,19]
        properties[0]: Property[6,7] shorthand kind="init"
          key: Identifier[6,7] name="x"
          value: Identifier[6,7] name="x"
        properties[1]: Property[9,10] shorthand kind="init"
          key: Identifier[9,10] name="y"
          value: Identifier[9,10] name="y"
        properties[2]: RestElement[12,16]
          argument: Identifier[15,16] name="z"
      init: Identifier[22,25] name="obj"
```

## parses: errors

```
warning[16,17]:rest-trailing-comma
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Comma is not permitted after the rest element (1:16)
```
