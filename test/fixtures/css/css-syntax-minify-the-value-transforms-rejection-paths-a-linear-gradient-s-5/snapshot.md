## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,29|13,28] ident[29,31] whitespace[31,32] ident[32,35] whitespace[35,36] ident[36,41] comma[41,42] hash[42,46|43,46]# comma[46,47] hash[47,51|48,51] right-parenthesis[51,52] right-curly-bracket[52,53] end=53
```

## parses: tree

```
Stylesheet[0,53]
  rules: QualifiedRule[0,53] block[1,53]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,52] name="background" name[2,12] value[13,52]
      value: Function[13,52] name="linear-gradient" name[13,28]
        value[0]: Ident[29,31] value="to"
        value[1]: Whitespace[31,32] value=" "
        value[2]: Ident[32,35] value="top"
        value[3]: Whitespace[35,36] value=" "
        value[4]: Ident[36,41] value="right"
        value[5]: Comma[41,42] value=","
        value[6]: Hash[42,46] value="fff" id name[43,46]
        value[7]: Comma[46,47] value=","
        value[8]: Hash[47,51] value="000" name[48,51]
```

## prints {"mode":"beautify"}: code

```
a {
  background: linear-gradient(to top right, #fff, #000);
}

```

## prints {"mode":"minify"}: code

```
a{background:linear-gradient(to top right,#fff,#000)}
```

## prints {"mode":"copy"}: code

```
a{background:linear-gradient(to top right,#fff,#000)}
```
