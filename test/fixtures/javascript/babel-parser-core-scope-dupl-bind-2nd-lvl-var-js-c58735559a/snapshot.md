## tokenizes: tokens

```
name[0,3] name[4,7] ;[7,8] name[9,12] name[13,16] =[17,18] num[19,20] ;[20,21] var[22,25] name[26,29] =[30,31] num[32,33] ;[33,34] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body[0]: VariableDeclaration[0,8] kind="let"
    declarations: VariableDeclarator[4,7]
      id: Identifier[4,7] name="bar"
  body[1]: VariableDeclaration[9,21] kind="let"
    declarations: VariableDeclarator[13,20]
      id: Identifier[13,16] name="foo"
      init: Literal[19,20] value=1 raw="1"
  body[2]: VariableDeclaration[22,34] kind="var"
    declarations: VariableDeclarator[26,33]
      id: Identifier[26,29] name="foo"
      init: Literal[32,33] value=1 raw="1"
```

## parses: errors

```
warning[26,29]:var-redeclaration
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Identifier 'foo' has already been declared (3:4)
```
