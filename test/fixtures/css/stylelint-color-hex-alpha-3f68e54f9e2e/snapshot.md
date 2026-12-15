## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] function[16,32|16,31] ident[32,34] whitespace[34,35] ident[35,39] comma[39,40] whitespace[40,41] hash[41,46|42,46]# comma[46,47] whitespace[47,48] hash[48,57|49,57] whitespace[57,58] percentage[58,62|58,61]integer right-parenthesis[62,63] semicolon[63,64] whitespace[64,65] right-curly-bracket[65,66] end=66
```

## parses: tree

```
Stylesheet[0,66]
  rules: QualifiedRule[0,66] block[2,66]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,63] name="background" name[4,14] value[16,63]
      value: Function[16,63] name="linear-gradient" name[16,31]
        value[0]: Ident[32,34] value="to"
        value[1]: Whitespace[34,35] value=" "
        value[2]: Ident[35,39] value="left"
        value[3]: Comma[39,40] value=","
        value[4]: Whitespace[40,41] value=" "
        value[5]: Hash[41,46] value="fffa" id name[42,46]
        value[6]: Comma[46,47] value=","
        value[7]: Whitespace[47,48] value=" "
        value[8]: Hash[48,57] value="000000aa" name[49,57]
        value[9]: Whitespace[57,58] value=" "
        value[10]: Percentage[58,62] value=100 integer value[58,61]
```

## prints {"mode":"beautify"}: code

```
a {
  background: linear-gradient(to left, #fffa, #000000aa 100%);
}

```

## prints {"mode":"minify"}: code

```
a{background:linear-gradient(270deg,#fffa,#000a)}
```

## prints {"mode":"copy"}: code

```
a { background: linear-gradient(to left, #fffa, #000000aa 100%); }
```
