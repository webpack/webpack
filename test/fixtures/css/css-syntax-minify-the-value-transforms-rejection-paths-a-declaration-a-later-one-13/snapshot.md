## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] ident[10,15] semicolon[15,16] ident[16,23] colon[23,24] ident[24,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[1,29]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,15] name="display" name[2,9] value[10,15]
      value: Ident[10,15] value="block"
    declarations[1]: Declaration[16,28] name="display" name[16,23] value[24,28]
      value: Ident[24,28] value="flex"
```

## prints {"mode":"beautify"}: code

```
a {
  display: block;
  display: flex;
}

```

## prints {"mode":"minify"}: code

```
a{display:block;display:flex}
```

## prints {"mode":"copy"}: code

```
a{display:block;display:flex}
```
