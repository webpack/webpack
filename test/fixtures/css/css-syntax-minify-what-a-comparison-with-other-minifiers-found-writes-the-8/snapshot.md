## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] ident[12,13] dimension[13,16|13,15|15,16]number whitespace[16,17] ident[17,25] whitespace[25,26] ident[26,35] whitespace[35,36] dimension[36,40|36,39|39,40]number right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: QualifiedRule[0,41] block[1,41]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,40] name="animation" name[2,11] value[12,40]
      value[0]: Ident[12,13] value="x"
      value[1]: Dimension[13,16] name="s" value=0.8 name[15,16] value[13,15]
      value[2]: Whitespace[16,17] value=" "
      value[3]: Ident[17,25] value="infinite"
      value[4]: Whitespace[25,26] value=" "
      value[5]: Ident[26,35] value="alternate"
      value[6]: Whitespace[35,36] value=" "
      value[7]: Dimension[36,40] name="s" value=-0.2 name[39,40] value[36,39]
```

## prints {"mode":"beautify"}: code

```
a {
  animation: x 0.8s infinite alternate -0.2s;
}

```

## prints {"mode":"minify"}: code

```
a{animation:x.8s infinite alternate -.2s}
```

## prints {"mode":"copy"}: code

```
a{animation:x.8s infinite alternate -.2s}
```
