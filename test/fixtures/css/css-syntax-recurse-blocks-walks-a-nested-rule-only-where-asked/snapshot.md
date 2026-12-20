## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] left-curly-bracket[3,4] ident[4,9] colon[9,10] ident[10,14] right-curly-bracket[14,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[1,16]
    prelude: Ident[0,1] value="b"
    rules: QualifiedRule[2,15] block[3,15]
      prelude: Ident[2,3] value="c"
      declarations: Declaration[4,14] name="color" name[4,9] value[10,14]
        value: Ident[10,14] value="blue"
```

## prints {"mode":"beautify"}: code

```
b {
  c {
    color: blue;
  }
}

```

## prints {"mode":"minify"}: code

```
b{c{color:blue}}
```

## prints {"recurseBlocks":true,"visit":true}: visits

```
QualifiedRule[0,16] Ident[0,1] /Ident QualifiedRule[2,15] Ident[2,3] /Ident Declaration(color)[4,14] Ident[10,14] /Ident /Declaration /QualifiedRule /QualifiedRule
```

## prints {"recurseBlocks":false,"visit":true}: visits

```
QualifiedRule[0,16] Ident[0,1] /Ident /QualifiedRule
```

## prints {"mode":"minify","recurseBlocks":false}: code

```
b{c{color:blue}}
```

## prints {"mode":"copy"}: code

```
b{c{color:blue}}
```
