## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,17] colon[17,18] whitespace[18,19] function[19,38|19,37] ident[38,44] comma[44,45] whitespace[45,46] hash[46,50|47,50]# comma[50,51] whitespace[51,52] hash[52,56|53,56] whitespace[56,57] right-parenthesis[57,58] comma[58,59] whitespace[59,60] url[60,72|64,71] semicolon[72,73] whitespace[73,74] right-curly-bracket[74,75] end=75
```

## parses: tree

```
Stylesheet[0,75]
  rules: QualifiedRule[0,75] block[5,75]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations: Declaration[7,72] name="background" name[7,17] value[19,72]
      value[0]: Function[19,58] name="-o-linear-gradient" name[19,37]
        value[0]: Ident[38,44] value="bottom"
        value[1]: Comma[44,45] value=","
        value[2]: Whitespace[45,46] value=" "
        value[3]: Hash[46,50] value="fff" id name[47,50]
        value[4]: Comma[50,51] value=","
        value[5]: Whitespace[51,52] value=" "
        value[6]: Hash[52,56] value="000" name[53,56]
        value[7]: Whitespace[56,57] value=" "
      value[1]: Comma[58,59] value=","
      value[2]: Whitespace[59,60] value=" "
      value[3]: Url[60,72] value="foo.png" value[64,71]
```

## prints {"mode":"beautify"}: code

```
.foo {
  background: -o-linear-gradient(bottom, #fff, #000), url(foo.png);
}

```

## prints {"mode":"minify"}: code

```
.foo{background:-o-linear-gradient(bottom,#fff,#000),url(foo.png)}
```

## prints {"mode":"copy"}: code

```
.foo { background: -o-linear-gradient(bottom, #fff, #000 ), url(foo.png); }
```
