## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,31] whitespace[31,32] dimension[32,36|32,35|35,36]number semicolon[36,37] ident[37,47] colon[47,48] ident[48,58] whitespace[58,59] dimension[59,63|59,62|62,63]number comma[63,64] ident[64,82] whitespace[82,83] dimension[83,87|83,86|86,87]number right-curly-bracket[87,88] end=88
```

## parses: tree

```
Stylesheet[0,88]
  rules: QualifiedRule[0,88] block[1,88]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,36] name="transition" name[2,12] value[13,36]
      value[0]: Ident[13,31] value="-webkit-box-shadow"
      value[1]: Whitespace[31,32] value=" "
      value[2]: Dimension[32,36] name="s" value=0.25 name[35,36] value[32,35]
    declarations[1]: Declaration[37,87] name="transition" name[37,47] value[48,87]
      value[0]: Ident[48,58] value="box-shadow"
      value[1]: Whitespace[58,59] value=" "
      value[2]: Dimension[59,63] name="s" value=0.25 name[62,63] value[59,62]
      value[3]: Comma[63,64] value=","
      value[4]: Ident[64,82] value="-webkit-box-shadow"
      value[5]: Whitespace[82,83] value=" "
      value[6]: Dimension[83,87] name="s" value=0.25 name[86,87] value[83,86]
```

## prints {"mode":"beautify"}: code

```
a {
  transition: -webkit-box-shadow 0.25s;
  transition:
    box-shadow 0.25s,
    -webkit-box-shadow 0.25s;
}

```

## prints {"mode":"minify"}: code

```
a{transition:box-shadow.25s,-webkit-box-shadow.25s}
```

## prints {"mode":"copy"}: code

```
a{transition:-webkit-box-shadow .25s;transition:box-shadow .25s,-webkit-box-shadow .25s}
```
