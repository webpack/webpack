## tokenizes: tokens

```
name[0,5] name[6,7] =[8,9] name[10,11] ;[11,12] name[13,18] name[19,24] name[25,26] =[27,28] name[29,30] ;[30,31] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body[0]: VariableDeclaration[0,12] kind="using"
    declarations: VariableDeclarator[6,11]
      id: Identifier[6,7] name="x"
      init: Identifier[10,11] name="a"
  body[1]: VariableDeclaration[13,31] kind="await using"
    declarations: VariableDeclarator[25,30]
      id: Identifier[25,26] name="y"
      init: Identifier[29,30] name="b"
```

## prints {"mode":"beautify"}: code

```
using x = a;
await using y = b;
```

## prints {"mode":"minify"}: code

```
using x=a;await using y=b;
```

## prints {"mode":"copy"}: code

```
using x = a; await using y = b;
```
