## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,16] colon[16,17] whitespace[17,18] ident[18,24] whitespace[24,25] ident[25,30] whitespace[30,31] hash[31,35|32,35] whitespace[35,36] ident[36,39] semicolon[39,40] whitespace[40,41] ident[41,53] colon[53,54] whitespace[54,55] ident[55,60] semicolon[60,61] whitespace[61,62] right-curly-bracket[62,63] end=63
```

## parses: tree

```
Stylesheet[0,63]
  rules: QualifiedRule[0,63] block[2,63]
    prelude[0]: Ident[0,1] value="p"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,39] name="border-color" name[4,16] value[18,39]
      value[0]: Ident[18,24] value="yellow"
      value[1]: Whitespace[24,25] value=" "
      value[2]: Ident[25,30] value="green"
      value[3]: Whitespace[30,31] value=" "
      value[4]: Hash[31,35] value="000" name[32,35]
      value[5]: Whitespace[35,36] value=" "
      value[6]: Ident[36,39] value="red"
    declarations[1]: Declaration[41,60] name="border-color" name[41,53] value[55,60]
      value: Ident[55,60] value="black"
```

## prints {"mode":"beautify"}: code

```
p {
  border-color: yellow green #000 red;
  border-color: black;
}

```

## prints {"mode":"minify"}: code

```
p{border-color:#ff0 green#000 red;border-color:#000}
```

## prints {"mode":"copy"}: code

```
p { border-color: yellow green #000 red; border-color: black; }
```
