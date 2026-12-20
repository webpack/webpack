## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,14] whitespace[14,15] ident[15,16] dimension[16,19|16,18|18,19]number semicolon[19,20] ident[20,36] colon[36,37] dimension[37,40|37,39|39,40]number right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: QualifiedRule[0,41] block[1,41]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,19] name="transition" name[2,12] value[13,19]
      value[0]: Ident[13,14] value="a"
      value[1]: Whitespace[14,15] value=" "
      value[2]: Ident[15,16] value="b"
      value[3]: Dimension[16,19] name="s" value=0.2 name[18,19] value[16,18]
    declarations[1]: Declaration[20,40] name="transition-delay" name[20,36] value[37,40]
      value: Dimension[37,40] name="s" value=0.1 name[39,40] value[37,39]
```

## prints {"mode":"beautify"}: code

```
a {
  transition: a b 0.2s;
  transition-delay: 0.1s;
}

```

## prints {"mode":"minify"}: code

```
a{transition:a b.2s;transition-delay:.1s}
```

## prints {"mode":"copy"}: code

```
a{transition:a b.2s;transition-delay:.1s}
```
