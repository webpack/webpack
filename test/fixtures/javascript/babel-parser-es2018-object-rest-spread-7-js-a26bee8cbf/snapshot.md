## tokenizes: tokens

```
name[0,3] {[4,5] ...[6,9] name[9,10] ,[10,11] name[12,13] ,[13,14] name[15,16] }[17,18] =[19,20] name[21,24] ;[24,25] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: VariableDeclaration[0,25] kind="let"
    declarations: VariableDeclarator[4,24]
      id: ObjectPattern[4,18]
        properties[0]: RestElement[6,10]
          argument: Identifier[9,10] name="x"
        properties[1]: Property[12,13] shorthand kind="init"
          key: Identifier[12,13] name="y"
          value: Identifier[12,13] name="y"
        properties[2]: Property[15,16] shorthand kind="init"
          key: Identifier[15,16] name="z"
          value: Identifier[15,16] name="z"
      init: Identifier[21,24] name="obj"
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
