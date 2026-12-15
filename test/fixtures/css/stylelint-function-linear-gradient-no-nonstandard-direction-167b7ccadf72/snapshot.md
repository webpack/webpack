## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,17] colon[17,18] whitespace[18,19] function[19,35|19,34] ident[35,37] whitespace[37,38] ident[38,41] whitespace[41,42] ident[42,44] whitespace[44,45] ident[45,49] comma[49,50] whitespace[50,51] hash[51,55|52,55]# comma[55,56] whitespace[56,57] hash[57,61|58,61] right-parenthesis[61,62] semicolon[62,63] whitespace[63,64] right-curly-bracket[64,65] end=65
```

## parses: tree

```
Stylesheet[0,65]
  rules: QualifiedRule[0,65] block[5,65]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations: Declaration[7,62] name="background" name[7,17] value[19,62]
      value: Function[19,62] name="linear-gradient" name[19,34]
        value[0]: Ident[35,37] value="to"
        value[1]: Whitespace[37,38] value=" "
        value[2]: Ident[38,41] value="top"
        value[3]: Whitespace[41,42] value=" "
        value[4]: Ident[42,44] value="in"
        value[5]: Whitespace[44,45] value=" "
        value[6]: Ident[45,49] value="srgb"
        value[7]: Comma[49,50] value=","
        value[8]: Whitespace[50,51] value=" "
        value[9]: Hash[51,55] value="fff" id name[52,55]
        value[10]: Comma[55,56] value=","
        value[11]: Whitespace[56,57] value=" "
        value[12]: Hash[57,61] value="000" name[58,61]
```

## prints {"mode":"beautify"}: code

```
.foo {
  background: linear-gradient(to top in srgb, #fff, #000);
}

```

## prints {"mode":"minify"}: code

```
.foo{background:linear-gradient(to top in srgb,#fff,#000)}
```

## prints {"mode":"copy"}: code

```
.foo { background: linear-gradient(to top in srgb, #fff, #000); }
```
