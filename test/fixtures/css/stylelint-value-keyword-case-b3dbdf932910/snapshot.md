## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] at-keyword[15,23|16,23] semicolon[23,24] whitespace[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[2,26]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,23] name="font-size" name[4,13] value[15,23]
      value: AtKeyword[15,23] value="fsBLOCK" name[16,23]
```

## prints {"mode":"beautify"}: code

```
a {
  font-size: @fsBLOCK;
}

```

## prints {"mode":"minify"}: code

```
a{font-size:@fsBLOCK}
```

## prints {"mode":"copy"}: code

```
a { font-size: @fsBLOCK; }
```
