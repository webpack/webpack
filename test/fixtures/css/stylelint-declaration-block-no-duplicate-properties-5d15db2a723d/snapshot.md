## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] ident[13,25] semicolon[25,26] whitespace[26,27] ident[27,36] colon[36,37] whitespace[37,38] dimension[38,42|38,40|40,42]integer semicolon[42,43] whitespace[43,44] ident[44,55] colon[55,56] whitespace[56,57] number[57,60]integer semicolon[60,61] whitespace[61,62] ident[62,71] colon[71,72] whitespace[72,73] dimension[73,77|73,74|74,77]integer semicolon[77,78] whitespace[78,79] ident[79,84] colon[84,85] whitespace[85,86] ident[86,89] semicolon[89,90] whitespace[90,91] right-curly-bracket[91,92] end=92
```

## parses: tree

```
Stylesheet[0,92]
  rules: QualifiedRule[0,92] block[2,92]
    prelude[0]: Ident[0,1] value="p"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,25] name="display" name[4,11] value[13,25]
      value: Ident[13,25] value="inline-block"
    declarations[1]: Declaration[27,42] name="font-size" name[27,36] value[38,42]
      value: Dimension[38,42] name="px" value=16 integer name[40,42] value[38,40]
    declarations[2]: Declaration[44,60] name="font-weight" name[44,55] value[57,60]
      value: Number[57,60] value=400 integer value[57,60]
    declarations[3]: Declaration[62,77] name="font-size" name[62,71] value[73,77]
      value: Dimension[73,77] name="rem" value=1 integer name[74,77] value[73,74]
    declarations[4]: Declaration[79,89] name="color" name[79,84] value[86,89]
      value: Ident[86,89] value="red"
```

## prints {"mode":"beautify"}: code

```
p {
  display: inline-block;
  font-size: 16px;
  font-weight: 400;
  font-size: 1rem;
  color: red;
}

```

## prints {"mode":"minify"}: code

```
p{color:red;font-size:16px;font-weight:400;font-size:1rem;display:inline-block}
```

## prints {"mode":"copy"}: code

```
p { display: inline-block; font-size: 16px; font-weight: 400; font-size: 1rem; color: red; }
```
