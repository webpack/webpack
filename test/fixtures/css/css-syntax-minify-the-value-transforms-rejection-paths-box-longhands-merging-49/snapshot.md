## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,20] semicolon[20,21] ident[21,37] colon[37,38] dimension[38,41|38,40|40,41]number right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: QualifiedRule[0,42] block[1,42]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,20] name="transition" name[2,12] value[13,20]
      value: Ident[13,20] value="opacity"
    declarations[1]: Declaration[21,41] name="transition-delay" name[21,37] value[38,41]
      value: Dimension[38,41] name="s" value=0.1 name[40,41] value[38,40]
```

## prints {"mode":"beautify"}: code

```
a {
  transition: opacity;
  transition-delay: 0.1s;
}

```

## prints {"mode":"minify"}: code

```
a{transition:opacity;transition-delay:.1s}
```

## prints {"mode":"copy"}: code

```
a{transition:opacity;transition-delay:.1s}
```
