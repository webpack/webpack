## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,17] colon[17,18] whitespace[18,19] url[19,31|23,30] comma[31,32] whitespace[32,33] function[33,52|33,51] ident[52,58] comma[58,59] whitespace[59,60] hash[60,64|61,64]# comma[64,65] whitespace[65,66] hash[66,70|67,70] whitespace[70,71] right-parenthesis[71,72] comma[72,73] whitespace[73,74] url[74,86|78,85] semicolon[86,87] whitespace[87,88] right-curly-bracket[88,89] end=89
```

## parses: tree

```
Stylesheet[0,89]
  rules: QualifiedRule[0,89] block[5,89]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations: Declaration[7,86] name="background" name[7,17] value[19,86]
      value[0]: Url[19,31] value="foo.png" value[23,30]
      value[1]: Comma[31,32] value=","
      value[2]: Whitespace[32,33] value=" "
      value[3]: Function[33,72] name="-o-linear-gradient" name[33,51]
        value[0]: Ident[52,58] value="bottom"
        value[1]: Comma[58,59] value=","
        value[2]: Whitespace[59,60] value=" "
        value[3]: Hash[60,64] value="fff" id name[61,64]
        value[4]: Comma[64,65] value=","
        value[5]: Whitespace[65,66] value=" "
        value[6]: Hash[66,70] value="000" name[67,70]
        value[7]: Whitespace[70,71] value=" "
      value[4]: Comma[72,73] value=","
      value[5]: Whitespace[73,74] value=" "
      value[6]: Url[74,86] value="bar.png" value[78,85]
```

## prints {"mode":"beautify"}: code

```
.foo {
  background:
    url(foo.png), -o-linear-gradient(bottom, #fff, #000), url(bar.png);
}

```

## prints {"mode":"minify"}: code

```
.foo{background:url(foo.png),-o-linear-gradient(bottom,#fff,#000),url(bar.png)}
```

## prints {"mode":"copy"}: code

```
.foo { background: url(foo.png), -o-linear-gradient(bottom, #fff, #000 ), url(bar.png); }
```
