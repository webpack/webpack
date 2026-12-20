## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,17] colon[17,18] whitespace[18,19] url[19,31|23,30] comma[31,32] whitespace[32,33] function[33,57|33,56] ident[57,59] whitespace[59,60] ident[60,66] comma[66,67] whitespace[67,68] hash[68,72|69,72]# comma[72,73] whitespace[73,74] hash[74,78|75,78] right-parenthesis[78,79] comma[79,80] whitespace[80,81] url[81,93|85,92] semicolon[93,94] whitespace[94,95] right-curly-bracket[95,96] end=96
```

## parses: tree

```
Stylesheet[0,96]
  rules: QualifiedRule[0,96] block[5,96]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations: Declaration[7,93] name="background" name[7,17] value[19,93]
      value[0]: Url[19,31] value="foo.png" value[23,30]
      value[1]: Comma[31,32] value=","
      value[2]: Whitespace[32,33] value=" "
      value[3]: Function[33,79] name="-webkit-linear-gradient" name[33,56]
        value[0]: Ident[57,59] value="to"
        value[1]: Whitespace[59,60] value=" "
        value[2]: Ident[60,66] value="bottom"
        value[3]: Comma[66,67] value=","
        value[4]: Whitespace[67,68] value=" "
        value[5]: Hash[68,72] value="fff" id name[69,72]
        value[6]: Comma[72,73] value=","
        value[7]: Whitespace[73,74] value=" "
        value[8]: Hash[74,78] value="000" name[75,78]
      value[4]: Comma[79,80] value=","
      value[5]: Whitespace[80,81] value=" "
      value[6]: Url[81,93] value="bar.png" value[85,92]
```

## prints {"mode":"beautify"}: code

```
.foo {
  background:
    url(foo.png), -webkit-linear-gradient(to bottom, #fff, #000), url(bar.png);
}

```

## prints {"mode":"minify"}: code

```
.foo{background:url(foo.png),-webkit-linear-gradient(to bottom,#fff,#000),url(bar.png)}
```

## prints {"mode":"copy"}: code

```
.foo { background: url(foo.png), -webkit-linear-gradient(to bottom, #fff, #000), url(bar.png); }
```
