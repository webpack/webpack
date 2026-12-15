## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] percentage[13,15|13,14]integer whitespace[15,16] percentage[16,18|16,17]integer whitespace[18,19] delim[19,20] whitespace[20,21] ident[21,25] whitespace[25,26] ident[26,32] whitespace[32,33] ident[33,39] whitespace[39,40] ident[40,51] whitespace[51,52] ident[52,62] whitespace[62,63] ident[63,66] right-curly-bracket[66,67] end=67
```

## parses: tree

```
Stylesheet[0,67]
  rules: QualifiedRule[0,67] block[1,67]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,66] name="background" name[2,12] value[13,66]
      value[0]: Percentage[13,15] value=0 integer value[13,14]
      value[1]: Whitespace[15,16] value=" "
      value[2]: Percentage[16,18] value=0 integer value[16,17]
      value[3]: Whitespace[18,19] value=" "
      value[4]: Delim[19,20] value="/"
      value[5]: Whitespace[20,21] value=" "
      value[6]: Ident[21,25] value="auto"
      value[7]: Whitespace[25,26] value=" "
      value[8]: Ident[26,32] value="repeat"
      value[9]: Whitespace[32,33] value=" "
      value[10]: Ident[33,39] value="scroll"
      value[11]: Whitespace[39,40] value=" "
      value[12]: Ident[40,51] value="padding-box"
      value[13]: Whitespace[51,52] value=" "
      value[14]: Ident[52,62] value="border-box"
      value[15]: Whitespace[62,63] value=" "
      value[16]: Ident[63,66] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  background: 0% 0% / auto repeat scroll padding-box border-box red;
}

```

## prints {"mode":"minify"}: code

```
a{background:red}
```

## prints {"mode":"copy"}: code

```
a{background:0% 0% / auto repeat scroll padding-box border-box red}
```
