## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] ident[16,19] whitespace[19,20] dimension[20,24|20,23|23,24]number whitespace[24,25] ident[25,36] whitespace[36,37] dimension[37,41|37,39|39,41]integer semicolon[41,42] whitespace[42,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: QualifiedRule[0,44] block[2,44]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,41] name="transition" name[4,14] value[16,41]
      value[0]: Ident[16,19] value="foo"
      value[1]: Whitespace[19,20] value=" "
      value[2]: Dimension[20,24] name="s" value=0.8 name[23,24] value[20,23]
      value[3]: Whitespace[24,25] value=" "
      value[4]: Ident[25,36] value="ease-in-out"
      value[5]: Whitespace[36,37] value=" "
      value[6]: Dimension[37,41] name="ms" value=20 integer name[39,41] value[37,39]
```

## prints {"mode":"beautify"}: code

```
a {
  transition: foo 0.8s ease-in-out 20ms;
}

```

## prints {"mode":"minify"}: code

```
a{transition:foo.8s 20ms ease-in-out}
```

## prints {"mode":"copy"}: code

```
a { transition: foo 0.8s ease-in-out 20ms; }
```
