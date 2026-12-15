## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,8] colon[8,9] whitespace[9,10] ident[10,17] semicolon[17,18] whitespace[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[2,20]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,17] name="font" name[4,8] value[10,17]
      value: Ident[10,17] value="caption"
```

## prints {"mode":"beautify"}: code

```
a {
  font: caption;
}

```

## prints {"mode":"minify"}: code

```
a{font:caption}
```

## prints {"mode":"copy"}: code

```
a { font: caption; }
```
