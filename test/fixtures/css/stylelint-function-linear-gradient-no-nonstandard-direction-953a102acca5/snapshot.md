## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,17] colon[17,18] whitespace[18,19] url[19,31|23,30] comma[31,32] whitespace[32,33] function[33,52|33,51] ident[52,54] whitespace[54,55] ident[55,61] comma[61,62] whitespace[62,63] hash[63,67|64,67]# comma[67,68] whitespace[68,69] hash[69,73|70,73] right-parenthesis[73,74] comma[74,75] whitespace[75,76] url[76,88|80,87] semicolon[88,89] whitespace[89,90] right-curly-bracket[90,91] end=91
```

## parses: tree

```
Stylesheet[0,91]
  rules: QualifiedRule[0,91] block[5,91]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations: Declaration[7,88] name="background" name[7,17] value[19,88]
      value[0]: Url[19,31] value="foo.png" value[23,30]
      value[1]: Comma[31,32] value=","
      value[2]: Whitespace[32,33] value=" "
      value[3]: Function[33,74] name="-o-linear-gradient" name[33,51]
        value[0]: Ident[52,54] value="to"
        value[1]: Whitespace[54,55] value=" "
        value[2]: Ident[55,61] value="bottom"
        value[3]: Comma[61,62] value=","
        value[4]: Whitespace[62,63] value=" "
        value[5]: Hash[63,67] value="fff" id name[64,67]
        value[6]: Comma[67,68] value=","
        value[7]: Whitespace[68,69] value=" "
        value[8]: Hash[69,73] value="000" name[70,73]
      value[4]: Comma[74,75] value=","
      value[5]: Whitespace[75,76] value=" "
      value[6]: Url[76,88] value="bar.png" value[80,87]
```

## prints {"mode":"beautify"}: code

```
.foo {
  background:
    url(foo.png), -o-linear-gradient(to bottom, #fff, #000), url(bar.png);
}

```

## prints {"mode":"minify"}: code

```
.foo{background:url(foo.png),-o-linear-gradient(to bottom,#fff,#000),url(bar.png)}
```

## prints {"mode":"copy"}: code

```
.foo { background: url(foo.png), -o-linear-gradient(to bottom, #fff, #000), url(bar.png); }
```
