## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] function[16,32|16,31] ident[32,34] whitespace[34,35] ident[35,39] comma[39,40] whitespace[40,41] hash[41,45|42,45]# comma[45,46] whitespace[46,47] hash[47,54|48,54] whitespace[54,55] percentage[55,59|55,58]integer right-parenthesis[59,60] semicolon[60,61] whitespace[61,62] right-curly-bracket[62,63] end=63
```

## parses: tree

```
Stylesheet[0,63]
  rules: QualifiedRule[0,63] block[2,63]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,60] name="background" name[4,14] value[16,60]
      value: Function[16,60] name="linear-gradient" name[16,31]
        value[0]: Ident[32,34] value="to"
        value[1]: Whitespace[34,35] value=" "
        value[2]: Ident[35,39] value="left"
        value[3]: Comma[39,40] value=","
        value[4]: Whitespace[40,41] value=" "
        value[5]: Hash[41,45] value="fff" id name[42,45]
        value[6]: Comma[45,46] value=","
        value[7]: Whitespace[46,47] value=" "
        value[8]: Hash[47,54] value="000000" name[48,54]
        value[9]: Whitespace[54,55] value=" "
        value[10]: Percentage[55,59] value=100 integer value[55,58]
```

## prints {"mode":"beautify"}: code

```
a {
  background: linear-gradient(to left, #fff, #000000 100%);
}

```

## prints {"mode":"minify"}: code

```
a{background:linear-gradient(270deg,#fff,#000)}
```

## prints {"mode":"copy"}: code

```
a { background: linear-gradient(to left, #fff, #000000 100%); }
```
