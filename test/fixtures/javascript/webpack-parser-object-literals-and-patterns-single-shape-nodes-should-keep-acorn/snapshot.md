## tokenizes: tokens

```
const[0,5] {[6,7] ...[8,11] name[11,15] ,[15,16] name[17,18] }[19,20] =[21,22] name[23,24] ;[24,25] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: VariableDeclaration[0,25] kind="const"
    declarations: VariableDeclarator[6,24]
      id: ObjectPattern[6,20]
        properties[0]: RestElement[8,15]
          argument: Identifier[11,15] name="rest"
        properties[1]: Property[17,18] shorthand kind="init"
          key: Identifier[17,18] name="a"
          value: Identifier[17,18] name="a"
      init: Identifier[23,24] name="o"
```

## parses: errors

```
warning[15,16]:rest-trailing-comma
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Comma is not permitted after the rest element (1:15)
```
