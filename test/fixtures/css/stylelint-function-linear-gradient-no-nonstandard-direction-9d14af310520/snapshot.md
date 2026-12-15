## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,17] colon[17,18] whitespace[18,19] function[19,43|19,42] ident[43,49] comma[49,50] whitespace[50,51] hash[51,55|52,55]# comma[55,56] whitespace[56,57] hash[57,61|58,61] whitespace[61,62] right-parenthesis[62,63] comma[63,64] whitespace[64,65] url[65,77|69,76] semicolon[77,78] whitespace[78,79] right-curly-bracket[79,80] end=80
```

## parses: tree

```
Stylesheet[0,80]
  rules: QualifiedRule[0,80] block[5,80]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations: Declaration[7,77] name="background" name[7,17] value[19,77]
      value[0]: Function[19,63] name="-webkit-linear-gradient" name[19,42]
        value[0]: Ident[43,49] value="bottom"
        value[1]: Comma[49,50] value=","
        value[2]: Whitespace[50,51] value=" "
        value[3]: Hash[51,55] value="fff" id name[52,55]
        value[4]: Comma[55,56] value=","
        value[5]: Whitespace[56,57] value=" "
        value[6]: Hash[57,61] value="000" name[58,61]
        value[7]: Whitespace[61,62] value=" "
      value[1]: Comma[63,64] value=","
      value[2]: Whitespace[64,65] value=" "
      value[3]: Url[65,77] value="foo.png" value[69,76]
```

## prints {"mode":"beautify"}: code

```
.foo {
  background: -webkit-linear-gradient(bottom, #fff, #000), url(foo.png);
}

```

## prints {"mode":"minify"}: code

```
.foo{background:-webkit-linear-gradient(bottom,#fff,#000),url(foo.png)}
```

## prints {"mode":"copy"}: code

```
.foo { background: -webkit-linear-gradient(bottom, #fff, #000 ), url(foo.png); }
```
