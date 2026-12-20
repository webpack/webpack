## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] function[16,40|16,39] ident[40,46] comma[46,47] whitespace[47,48] hash[48,52|49,52] comma[52,53] whitespace[53,54] hash[54,58|55,58]# right-parenthesis[58,59] semicolon[59,60] whitespace[60,61] right-curly-bracket[61,62] end=62
```

## parses: tree

```
Stylesheet[0,62]
  rules: QualifiedRule[0,62] block[2,62]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,59] name="background" name[4,14] value[16,59]
      value: Function[16,59] name="-webkit-linear-gradient" name[16,39]
        value[0]: Ident[40,46] value="bottom"
        value[1]: Comma[46,47] value=","
        value[2]: Whitespace[47,48] value=" "
        value[3]: Hash[48,52] value="000" name[49,52]
        value[4]: Comma[52,53] value=","
        value[5]: Whitespace[53,54] value=" "
        value[6]: Hash[54,58] value="fff" id name[55,58]
```

## prints {"mode":"beautify"}: code

```
a {
  background: -webkit-linear-gradient(bottom, #000, #fff);
}

```

## prints {"mode":"minify"}: code

```
a{background:-webkit-linear-gradient(bottom,#000,#fff)}
```

## prints {"mode":"copy"}: code

```
a { background: -webkit-linear-gradient(bottom, #000, #fff); }
```
