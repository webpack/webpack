## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] ident[16,23] whitespace[23,24] dimension[24,29|24,28|28,29]number comma[29,30] whitespace[30,31] ident[31,40] whitespace[40,41] dimension[41,46|41,45|45,46]number semicolon[46,47] whitespace[47,48] right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules: QualifiedRule[0,49] block[2,49]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,46] name="transition" name[4,14] value[16,46]
      value[0]: Ident[16,23] value="opacity"
      value[1]: Whitespace[23,24] value=" "
      value[2]: Dimension[24,29] name="s" value=0.35 name[28,29] value[24,28]
      value[3]: Comma[29,30] value=","
      value[4]: Whitespace[30,31] value=" "
      value[5]: Ident[31,40] value="transform"
      value[6]: Whitespace[40,41] value=" "
      value[7]: Dimension[41,46] name="s" value=0.35 name[45,46] value[41,45]
```

## prints {"mode":"beautify"}: code

```
a {
  transition:
    opacity 0.35s,
    transform 0.35s;
}

```

## prints {"mode":"minify"}: code

```
a{transition:opacity.35s,transform.35s}
```

## prints {"mode":"copy"}: code

```
a { transition: opacity 0.35s, transform 0.35s; }
```
