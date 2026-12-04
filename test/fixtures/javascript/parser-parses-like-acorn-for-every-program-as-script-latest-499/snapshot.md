## tokenizes: tokens

```
name[0,3] {[4,5] name[6,7] }[8,9] =[10,11] name[12,13] ;[13,14] name[15,18] name[19,25]="a" =[26,27] num[28,29] ;[29,30] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="let"
    declarations: VariableDeclarator[4,13]
      id: ObjectPattern[4,9]
        properties: Property[6,7] shorthand kind="init"
          key: Identifier[6,7] name="a"
          value: Identifier[6,7] name="a"
      init: Identifier[12,13] name="b"
  body[1]: VariableDeclaration[15,30] kind="let"
    declarations: VariableDeclarator[19,29]
      id: Identifier[19,25] name="a"
      init: Literal[28,29] value=1 raw="1"
```

## parses: errors

```
warning[19,25]:var-redeclaration
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Identifier 'a' has already been declared (1:19)
```
