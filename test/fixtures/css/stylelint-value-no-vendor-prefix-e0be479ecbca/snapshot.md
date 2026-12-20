## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] function[16,32|16,31] ident[32,34] whitespace[34,35] ident[35,38] comma[38,39] whitespace[39,40] hash[40,44|41,44] comma[44,45] whitespace[45,46] hash[46,50|47,50]# right-parenthesis[50,51] semicolon[51,52] whitespace[52,53] right-curly-bracket[53,54] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules: QualifiedRule[0,54] block[2,54]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,51] name="background" name[4,14] value[16,51]
      value: Function[16,51] name="linear-gradient" name[16,31]
        value[0]: Ident[32,34] value="to"
        value[1]: Whitespace[34,35] value=" "
        value[2]: Ident[35,38] value="top"
        value[3]: Comma[38,39] value=","
        value[4]: Whitespace[39,40] value=" "
        value[5]: Hash[40,44] value="000" name[41,44]
        value[6]: Comma[44,45] value=","
        value[7]: Whitespace[45,46] value=" "
        value[8]: Hash[46,50] value="fff" id name[47,50]
```

## prints {"mode":"beautify"}: code

```
a {
  background: linear-gradient(to top, #000, #fff);
}

```

## prints {"mode":"minify"}: code

```
a{background:linear-gradient(#fff,#000)}
```

## prints {"mode":"copy"}: code

```
a { background: linear-gradient(to top, #000, #fff); }
```
