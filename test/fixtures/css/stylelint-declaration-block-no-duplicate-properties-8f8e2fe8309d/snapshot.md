## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] ident[13,25] semicolon[25,26] whitespace[26,27] ident[27,36] colon[36,37] whitespace[37,38] dimension[38,42|38,40|40,42]integer semicolon[42,43] whitespace[43,44] ident[44,53] colon[53,54] whitespace[54,55] dimension[55,59|55,56|56,59]integer semicolon[59,60] whitespace[60,61] ident[61,66] colon[66,67] whitespace[67,68] ident[68,71] semicolon[71,72] whitespace[72,73] right-curly-bracket[73,74] end=74
```

## parses: tree

```
Stylesheet[0,74]
  rules: QualifiedRule[0,74] block[2,74]
    prelude[0]: Ident[0,1] value="p"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,25] name="display" name[4,11] value[13,25]
      value: Ident[13,25] value="inline-block"
    declarations[1]: Declaration[27,42] name="font-size" name[27,36] value[38,42]
      value: Dimension[38,42] name="px" value=16 integer name[40,42] value[38,40]
    declarations[2]: Declaration[44,59] name="font-size" name[44,53] value[55,59]
      value: Dimension[55,59] name="rem" value=1 integer name[56,59] value[55,56]
    declarations[3]: Declaration[61,71] name="color" name[61,66] value[68,71]
      value: Ident[68,71] value="red"
```

## prints {"mode":"beautify"}: code

```
p {
  display: inline-block;
  font-size: 16px;
  font-size: 1rem;
  color: red;
}

```

## prints {"mode":"minify"}: code

```
p{color:red;font-size:16px;font-size:1rem;display:inline-block}
```

## prints {"mode":"copy"}: code

```
p { display: inline-block; font-size: 16px; font-size: 1rem; color: red; }
```
