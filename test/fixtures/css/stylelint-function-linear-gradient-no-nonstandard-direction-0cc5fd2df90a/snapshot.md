## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,17] colon[17,18] whitespace[18,19] url[19,31|23,30] comma[31,32] whitespace[32,33] function[33,53|33,52] ident[53,59] comma[59,60] whitespace[60,61] hash[61,65|62,65]# comma[65,66] whitespace[66,67] hash[67,71|68,71] whitespace[71,72] right-parenthesis[72,73] comma[73,74] whitespace[74,75] url[75,87|79,86] semicolon[87,88] whitespace[88,89] right-curly-bracket[89,90] end=90
```

## parses: tree

```
Stylesheet[0,90]
  rules: QualifiedRule[0,90] block[5,90]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations: Declaration[7,87] name="background" name[7,17] value[19,87]
      value[0]: Url[19,31] value="foo.png" value[23,30]
      value[1]: Comma[31,32] value=","
      value[2]: Whitespace[32,33] value=" "
      value[3]: Function[33,73] name="-ms-linear-gradient" name[33,52]
        value[0]: Ident[53,59] value="bottom"
        value[1]: Comma[59,60] value=","
        value[2]: Whitespace[60,61] value=" "
        value[3]: Hash[61,65] value="fff" id name[62,65]
        value[4]: Comma[65,66] value=","
        value[5]: Whitespace[66,67] value=" "
        value[6]: Hash[67,71] value="000" name[68,71]
        value[7]: Whitespace[71,72] value=" "
      value[4]: Comma[73,74] value=","
      value[5]: Whitespace[74,75] value=" "
      value[6]: Url[75,87] value="bar.png" value[79,86]
```

## prints {"mode":"beautify"}: code

```
.foo {
  background:
    url(foo.png), -ms-linear-gradient(bottom, #fff, #000), url(bar.png);
}

```

## prints {"mode":"minify"}: code

```
.foo{background:url(foo.png),-ms-linear-gradient(bottom,#fff,#000),url(bar.png)}
```

## prints {"mode":"copy"}: code

```
.foo { background: url(foo.png), -ms-linear-gradient(bottom, #fff, #000 ), url(bar.png); }
```
