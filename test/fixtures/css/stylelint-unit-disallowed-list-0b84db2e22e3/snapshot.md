## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,15] colon[15,16] whitespace[16,17] dimension[17,23|17,20|20,23]number semicolon[23,24] whitespace[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[2,26]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,23] name="line-height" name[4,15] value[17,23]
      value: Dimension[17,23] name="REM" value=1.2 name[20,23] value[17,20]
```

## prints {"mode":"beautify"}: code

```
a {
  line-height: 1.2rem;
}

```

## prints {"mode":"minify"}: code

```
a{line-height:1.2rem}
```

## prints {"mode":"copy"}: code

```
a { line-height: 1.2REM; }
```
