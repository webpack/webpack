## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] dimension[13,16|13,15|15,16]number semicolon[16,17] ident[17,36] colon[36,37] dimension[37,39|37,38|38,39]integer right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[1,40]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,16] name="transition" name[2,12] value[13,16]
      value: Dimension[13,16] name="s" value=0.2 name[15,16] value[13,15]
    declarations[1]: Declaration[17,39] name="transition-duration" name[17,36] value[37,39]
      value: Dimension[37,39] name="s" value=0 integer name[38,39] value[37,38]
```

## prints {"mode":"beautify"}: code

```
a {
  transition: 0.2s;
  transition-duration: 0s;
}

```

## prints {"mode":"minify"}: code

```
a{transition:all}
```

## prints {"mode":"copy"}: code

```
a{transition:.2s;transition-duration:0s}
```
