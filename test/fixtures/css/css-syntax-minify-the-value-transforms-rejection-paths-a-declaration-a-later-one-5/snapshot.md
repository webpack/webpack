## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] number[10,12]number semicolon[12,13] ident[13,20] colon[20,21] number[21,22]integer right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[1,23]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,12] name="opacity" name[2,9] value[10,12]
      value: Number[10,12] value=0.5 value[10,12]
    declarations[1]: Declaration[13,22] name="opacity" name[13,20] value[21,22]
      value: Number[21,22] value=1 integer value[21,22]
```

## prints {"mode":"beautify"}: code

```
a {
  opacity: 0.5;
  opacity: 1;
}

```

## prints {"mode":"minify"}: code

```
a{opacity:1}
```

## prints {"mode":"copy"}: code

```
a{opacity:.5;opacity:1}
```
