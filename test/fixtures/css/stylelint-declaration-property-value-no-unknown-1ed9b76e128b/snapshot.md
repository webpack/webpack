## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] ident[16,32] whitespace[32,33] dimension[33,37|33,36|36,37]number whitespace[37,38] ident[38,49] whitespace[49,50] number[50,51]integer semicolon[51,52] whitespace[52,53] right-curly-bracket[53,54] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules: QualifiedRule[0,54] block[2,54]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,51] name="transition" name[4,14] value[16,51]
      value[0]: Ident[16,32] value="background-color"
      value[1]: Whitespace[32,33] value=" "
      value[2]: Dimension[33,37] name="s" value=0.6 name[36,37] value[33,36]
      value[3]: Whitespace[37,38] value=" "
      value[4]: Ident[38,49] value="ease-in-out"
      value[5]: Whitespace[49,50] value=" "
      value[6]: Number[50,51] value=0 integer value[50,51]
```

## prints {"mode":"beautify"}: code

```
a {
  transition: background-color 0.6s ease-in-out 0;
}

```

## prints {"mode":"minify"}: code

```
a{transition:background-color.6s ease-in-out 0}
```

## prints {"mode":"copy"}: code

```
a { transition: background-color 0.6s ease-in-out 0; }
```
