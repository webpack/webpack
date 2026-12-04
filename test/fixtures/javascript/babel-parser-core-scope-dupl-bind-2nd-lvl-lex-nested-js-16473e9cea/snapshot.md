## tokenizes: tokens

```
{[0,1] name[4,7] name[8,11] ;[11,12] var[15,18] name[19,22] =[23,24] num[25,26] ;[26,27] name[30,33] name[34,37] =[38,39] num[40,41] ;[41,42] }[43,44] end=45
```

## parses: tree

```
Program[0,45] sourceType="module"
  body: BlockStatement[0,44]
    body[0]: VariableDeclaration[4,12] kind="let"
      declarations: VariableDeclarator[8,11]
        id: Identifier[8,11] name="bar"
    body[1]: VariableDeclaration[15,27] kind="var"
      declarations: VariableDeclarator[19,26]
        id: Identifier[19,22] name="foo"
        init: Literal[25,26] value=1 raw="1"
    body[2]: VariableDeclaration[30,42] kind="let"
      declarations: VariableDeclarator[34,41]
        id: Identifier[34,37] name="foo"
        init: Literal[40,41] value=1 raw="1"
```

## parses: errors

```
warning[34,37]:var-redeclaration
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Identifier 'foo' has already been declared (4:6)
```
