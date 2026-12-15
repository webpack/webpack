## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,17] colon[17,18] whitespace[18,19] function[19,40|19,39] ident[40,43] comma[43,44] whitespace[44,45] hash[45,49|46,49]# comma[49,50] whitespace[50,51] hash[51,55|52,55] right-parenthesis[55,56] semicolon[56,57] whitespace[57,58] right-curly-bracket[58,59] end=59
```

## parses: tree

```
Stylesheet[0,59]
  rules: QualifiedRule[0,59] block[5,59]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations: Declaration[7,56] name="background" name[7,17] value[19,56]
      value: Function[19,56] name="-moz-linear-gradient" name[19,39]
        value[0]: Ident[40,43] value="top"
        value[1]: Comma[43,44] value=","
        value[2]: Whitespace[44,45] value=" "
        value[3]: Hash[45,49] value="fff" id name[46,49]
        value[4]: Comma[49,50] value=","
        value[5]: Whitespace[50,51] value=" "
        value[6]: Hash[51,55] value="000" name[52,55]
```

## prints {"mode":"beautify"}: code

```
.foo {
  background: -moz-linear-gradient(top, #fff, #000);
}

```

## prints {"mode":"minify"}: code

```
.foo{background:-moz-linear-gradient(top,#fff,#000)}
```

## prints {"mode":"copy"}: code

```
.foo { background: -moz-linear-gradient(top, #fff, #000); }
```
