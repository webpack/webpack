## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] hash[16,23|17,23]# comma[23,24] whitespace[24,25] function[25,29|25,28] number[29,32]integer comma[32,33] whitespace[33,34] number[34,37]integer comma[37,38] whitespace[38,39] number[39,40]integer right-parenthesis[40,41] comma[41,42] whitespace[42,43] ident[43,48] semicolon[48,49] whitespace[49,50] right-curly-bracket[50,51] end=51
```

## parses: tree

```
Stylesheet[0,51]
  rules: QualifiedRule[0,51] block[2,51]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,48] name="background" name[4,14] value[16,48]
      value[0]: Hash[16,23] value="fff1a1" id name[17,23]
      value[1]: Comma[23,24] value=","
      value[2]: Whitespace[24,25] value=" "
      value[3]: Function[25,41] name="rgb" name[25,28]
        value[0]: Number[29,32] value=250 integer value[29,32]
        value[1]: Comma[32,33] value=","
        value[2]: Whitespace[33,34] value=" "
        value[3]: Number[34,37] value=250 integer value[34,37]
        value[4]: Comma[37,38] value=","
        value[5]: Whitespace[38,39] value=" "
        value[6]: Number[39,40] value=0 integer value[39,40]
      value[4]: Comma[41,42] value=","
      value[5]: Whitespace[42,43] value=" "
      value[6]: Ident[43,48] value="black"
```

## prints {"mode":"beautify"}: code

```
a {
  background: #fff1a1, rgb(250, 250, 0), black;
}

```

## prints {"mode":"minify"}: code

```
a{background:#fff1a1,#fafa00,#000}
```

## prints {"mode":"copy"}: code

```
a { background: #fff1a1, rgb(250, 250, 0), black; }
```
