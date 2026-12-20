## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,16] whitespace[16,17] dimension[17,20|17,19|19,20]number semicolon[20,21] ident[21,37] colon[37,38] dimension[38,41|38,40|40,41]number right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: QualifiedRule[0,42] block[1,42]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,20] name="transition" name[2,12] value[13,20]
      value[0]: Ident[13,16] value="all"
      value[1]: Whitespace[16,17] value=" "
      value[2]: Dimension[17,20] name="s" value=0.2 name[19,20] value[17,19]
    declarations[1]: Declaration[21,41] name="transition-delay" name[21,37] value[38,41]
      value: Dimension[38,41] name="s" value=0.1 name[40,41] value[38,40]
```

## prints {"mode":"beautify"}: code

```
a {
  transition: all 0.2s;
  transition-delay: 0.1s;
}

```

## prints {"mode":"minify"}: code

```
a{transition:.2s.1s}
```

## prints {"mode":"copy"}: code

```
a{transition:all .2s;transition-delay:.1s}
```
