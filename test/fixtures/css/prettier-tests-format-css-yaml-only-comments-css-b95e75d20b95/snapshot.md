## tokenizes: tokens

```
ident[0,3] whitespace[3,4] delim[4,5] whitespace[5,6] ident[6,13] whitespace[13,14] number[14,15]integer whitespace[15,16] delim[16,17] whitespace[17,18] ident[18,25] whitespace[25,26] number[26,27]integer whitespace[27,28] delim[28,29] whitespace[29,30] ident[30,37] whitespace[37,38] number[38,39]integer whitespace[39,40] ident[40,43] whitespace[43,45] ident[45,46] whitespace[46,47] left-curly-bracket[47,48] whitespace[48,53] ident[53,58] colon[58,59] whitespace[59,60] ident[60,63] semicolon[63,64] whitespace[64,65] right-curly-bracket[65,66] whitespace[66,67] end=67
```

## parses: tree

```
Stylesheet[0,67]
  rules: QualifiedRule[0,66] block[47,66]
    prelude[0]: Ident[0,3] value="---"
    prelude[1]: Whitespace[3,4] value="\n"
    prelude[2]: Delim[4,5] value="#"
    prelude[3]: Whitespace[5,6] value=" "
    prelude[4]: Ident[6,13] value="comment"
    prelude[5]: Whitespace[13,14] value=" "
    prelude[6]: Number[14,15] value=1 integer value[14,15]
    prelude[7]: Whitespace[15,16] value="\n"
    prelude[8]: Delim[16,17] value="#"
    prelude[9]: Whitespace[17,18] value=" "
    prelude[10]: Ident[18,25] value="comment"
    prelude[11]: Whitespace[25,26] value=" "
    prelude[12]: Number[26,27] value=2 integer value[26,27]
    prelude[13]: Whitespace[27,28] value="\n"
    prelude[14]: Delim[28,29] value="#"
    prelude[15]: Whitespace[29,30] value=" "
    prelude[16]: Ident[30,37] value="comment"
    prelude[17]: Whitespace[37,38] value=" "
    prelude[18]: Number[38,39] value=3 integer value[38,39]
    prelude[19]: Whitespace[39,40] value="\n"
    prelude[20]: Ident[40,43] value="---"
    prelude[21]: Whitespace[43,45] value="\n\n"
    prelude[22]: Ident[45,46] value="a"
    prelude[23]: Whitespace[46,47] value=" "
    declarations: Declaration[53,63] name="color" name[53,58] value[60,63]
      value: Ident[60,63] value="red"
```

## prints {"mode":"beautify"}: code

```
--- # comment 1 # comment 2 # comment 3 --- a {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
--- # comment 1 # comment 2 # comment 3 --- a{color:red}
```

## prints {"mode":"copy"}: code

```
---
# comment 1
# comment 2
# comment 3
---

a {
    color: red;
}

```
