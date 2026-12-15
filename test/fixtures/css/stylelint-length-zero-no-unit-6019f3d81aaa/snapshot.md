## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,7] colon[7,8] whitespace[8,9] dimension[9,15|9,13|13,15]number semicolon[15,16] whitespace[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[2,18]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,15] name="top" name[4,7] value[9,15]
      value: Dimension[9,15] name="em" value=0.01 name[13,15] value[9,13]
```

## prints {"mode":"beautify"}: code

```
a {
  top: 0.01em;
}

```

## prints {"mode":"minify"}: code

```
a{top:.01em}
```

## prints {"mode":"copy"}: code

```
a { top: 0.01em; }
```
