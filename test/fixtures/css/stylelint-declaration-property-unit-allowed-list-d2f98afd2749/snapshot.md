## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,7] colon[7,8] whitespace[8,9] number[9,10]integer semicolon[10,11] whitespace[11,12] right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: QualifiedRule[0,13] block[2,13]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,10] name="top" name[4,7] value[9,10]
      value: Number[9,10] value=0 integer value[9,10]
```

## prints {"mode":"beautify"}: code

```
a {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
a{top:0}
```

## prints {"mode":"copy"}: code

```
a { top: 0; }
```
