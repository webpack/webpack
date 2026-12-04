## tokenizes: tokens

```
{[0,1] name[4,7] name[8,9] ;[9,10] {[13,14] var[15,18] name[19,20] ;[20,21] }[22,23] }[24,25] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: BlockStatement[0,25]
    body[0]: VariableDeclaration[4,10] kind="let"
      declarations: VariableDeclarator[8,9]
        id: Identifier[8,9] name="a"
    body[1]: BlockStatement[13,23]
      body: VariableDeclaration[15,21] kind="var"
        declarations: VariableDeclarator[19,20]
          id: Identifier[19,20] name="a"
```

## parses: errors

```
warning[19,20]:var-redeclaration
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Identifier 'a' has already been declared (3:8)
```
