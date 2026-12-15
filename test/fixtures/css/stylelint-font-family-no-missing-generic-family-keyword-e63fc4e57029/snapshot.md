## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,8] colon[8,9] whitespace[9,10] ident[10,23] semicolon[23,24] whitespace[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[2,26]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,23] name="font" name[4,8] value[10,23]
      value: Ident[10,23] value="small-caption"
```

## prints {"mode":"beautify"}: code

```
a {
  font: small-caption;
}

```

## prints {"mode":"minify"}: code

```
a{font:small-caption}
```

## prints {"mode":"copy"}: code

```
a { font: small-caption; }
```
