## tokenizes: tokens

```
hash[0,3|1,3]# whitespace[3,4] delim[4,5] whitespace[5,6] delim[6,7] ident[7,9] whitespace[9,10] delim[10,11] whitespace[11,12] delim[12,13] ident[13,16] whitespace[16,17] left-curly-bracket[17,18] whitespace[18,19] ident[19,22] colon[22,23] whitespace[23,24] number[24,25]integer semicolon[25,26] whitespace[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[17,28]
    prelude[0]: Hash[0,3] value="id" id name[1,3]
    prelude[1]: Whitespace[3,4] value=" "
    prelude[2]: Delim[4,5] value=">"
    prelude[3]: Whitespace[5,6] value=" "
    prelude[4]: Delim[6,7] value="."
    prelude[5]: Ident[7,9] value="cl"
    prelude[6]: Whitespace[9,10] value=" "
    prelude[7]: Delim[10,11] value="+"
    prelude[8]: Whitespace[11,12] value=" "
    prelude[9]: Delim[12,13] value="."
    prelude[10]: Ident[13,16] value="cl2"
    prelude[11]: Whitespace[16,17] value=" "
    declarations: Declaration[19,25] name="top" name[19,22] value[24,25]
      value: Number[24,25] value=0 integer value[24,25]
```

## prints {"mode":"beautify"}: code

```
#id > .cl + .cl2 {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
#id>.cl+.cl2{top:0}
```

## prints {"mode":"copy"}: code

```
#id > .cl + .cl2 { top: 0; }
```
