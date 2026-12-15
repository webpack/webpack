## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,23] whitespace[23,24] dimension[24,28|24,27|27,28]number semicolon[28,29] ident[29,39] colon[39,40] ident[40,50] whitespace[50,51] dimension[51,55|51,54|54,55]number comma[55,56] ident[56,74] whitespace[74,75] dimension[75,79|75,78|78,79]number right-curly-bracket[79,80] end=80
```

## parses: tree

```
Stylesheet[0,80]
  rules: QualifiedRule[0,80] block[1,80]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,28] name="transition" name[2,12] value[13,28]
      value[0]: Ident[13,23] value="box-shadow"
      value[1]: Whitespace[23,24] value=" "
      value[2]: Dimension[24,28] name="s" value=0.25 name[27,28] value[24,27]
    declarations[1]: Declaration[29,79] name="transition" name[29,39] value[40,79]
      value[0]: Ident[40,50] value="box-shadow"
      value[1]: Whitespace[50,51] value=" "
      value[2]: Dimension[51,55] name="s" value=0.25 name[54,55] value[51,54]
      value[3]: Comma[55,56] value=","
      value[4]: Ident[56,74] value="-webkit-box-shadow"
      value[5]: Whitespace[74,75] value=" "
      value[6]: Dimension[75,79] name="s" value=0.25 name[78,79] value[75,78]
```

## prints {"mode":"beautify"}: code

```
a {
  transition: box-shadow 0.25s;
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
a{transition:box-shadow .25s;transition:box-shadow .25s,-webkit-box-shadow .25s}
```
