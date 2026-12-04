## tokenizes: tokens

```
const[0,5] name[6,9] =[9,10] num[10,11] ,[11,12] name[13,16] =[16,17] num[17,18] ;[18,19] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body: VariableDeclaration[0,19] kind="const"
    declarations[0]: VariableDeclarator[6,11]
      id: Identifier[6,9] name="foo"
      init: Literal[10,11] value=1 raw="1"
    declarations[1]: VariableDeclarator[13,18]
      id: Identifier[13,16] name="foo"
      init: Literal[17,18] value=2 raw="2"
```

## parses: errors

```
warning[13,16]:var-redeclaration
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Identifier 'foo' has already been declared (1:13)
```
