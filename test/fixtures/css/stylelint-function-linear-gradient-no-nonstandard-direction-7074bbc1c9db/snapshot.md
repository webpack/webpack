## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,17] colon[17,18] whitespace[18,19] function[19,43|19,42] ident[43,45] whitespace[45,46] ident[46,52] comma[52,53] whitespace[53,54] hash[54,58|55,58]# comma[58,59] whitespace[59,60] hash[60,64|61,64] right-parenthesis[64,65] comma[65,66] whitespace[66,67] url[67,79|71,78] semicolon[79,80] whitespace[80,81] right-curly-bracket[81,82] end=82
```

## parses: tree

```
Stylesheet[0,82]
  rules: QualifiedRule[0,82] block[5,82]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations: Declaration[7,79] name="background" name[7,17] value[19,79]
      value[0]: Function[19,65] name="-webkit-linear-gradient" name[19,42]
        value[0]: Ident[43,45] value="to"
        value[1]: Whitespace[45,46] value=" "
        value[2]: Ident[46,52] value="bottom"
        value[3]: Comma[52,53] value=","
        value[4]: Whitespace[53,54] value=" "
        value[5]: Hash[54,58] value="fff" id name[55,58]
        value[6]: Comma[58,59] value=","
        value[7]: Whitespace[59,60] value=" "
        value[8]: Hash[60,64] value="000" name[61,64]
      value[1]: Comma[65,66] value=","
      value[2]: Whitespace[66,67] value=" "
      value[3]: Url[67,79] value="foo.png" value[71,78]
```

## prints {"mode":"beautify"}: code

```
.foo {
  background: -webkit-linear-gradient(to bottom, #fff, #000), url(foo.png);
}

```

## prints {"mode":"minify"}: code

```
.foo{background:-webkit-linear-gradient(to bottom,#fff,#000),url(foo.png)}
```

## prints {"mode":"copy"}: code

```
.foo { background: -webkit-linear-gradient(to bottom, #fff, #000), url(foo.png); }
```
