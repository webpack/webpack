## blanks: code

```
let a                                                                      ;
let b                                  ;
let c             ;

```

## tokenizes: tokens

```
name[0,3] name[4,5] ;[75,76] name[77,80] name[81,82] ;[116,117] name[118,121] name[122,123] ;[136,137] end=138
```

## parses: tree

```
Program[0,138] sourceType="module"
  body[0]: VariableDeclaration[0,76] kind="let"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="a"
  body[1]: VariableDeclaration[77,117] kind="let"
    declarations: VariableDeclarator[81,82]
      id: Identifier[81,82] name="b"
  body[2]: VariableDeclaration[118,137] kind="let"
    declarations: VariableDeclarator[122,123]
      id: Identifier[122,123] name="c"
```

## prints {"mode":"beautify"}: code

```
let a;
let b;
let c;
```

## prints {"mode":"minify"}: code

```
let a;let b;let c;
```

## prints {"mode":"copy"}: code

```
let a                                                                      ;
let b                                  ;
let c             ;

```
