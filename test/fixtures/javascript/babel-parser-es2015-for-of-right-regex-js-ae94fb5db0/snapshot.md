## tokenizes: tokens

```
for[0,3] ([4,5] var[5,8] name[9,10] name[11,13] regexp[14,20|15,18|19,20]=/foo/g )[20,21] ;[21,22] for[24,27] ([28,29] var[29,32] name[33,34] =[35,36] name[37,39] /[40,41] name[41,44] /[44,45] name[45,46] ;[46,47] ;[47,48] )[48,49] ;[49,50] end=50
```

## parses: tree

```
Program[0,50] sourceType="module"
  body[0]: ForOfStatement[0,22]
    left: VariableDeclaration[5,10] kind="var"
      declarations: VariableDeclarator[9,10]
        id: Identifier[9,10] name="x"
    right: Literal[14,20] raw="/foo/g"
    body: EmptyStatement[21,22]
  body[1]: ForStatement[24,50]
    init: VariableDeclaration[29,46] kind="var"
      declarations: VariableDeclarator[33,46]
        id: Identifier[33,34] name="x"
        init: BinaryExpression[37,46] operator="/"
          left: BinaryExpression[37,44] operator="/"
            left: Identifier[37,39] name="of"
            right: Identifier[41,44] name="foo"
          right: Identifier[45,46] name="g"
    body: EmptyStatement[49,50]
```

## prints {"mode":"beautify"}: code

```
for (var x of /foo/g) ;

for (var x = of / foo / g; ;) ;
```

## prints {"mode":"minify"}: code

```
for(var x of/foo/g);for(var x=of/foo/g;;);
```

## prints {"mode":"copy"}: code

```
for (var x of /foo/g);

for (var x = of /foo/g;;);
```
