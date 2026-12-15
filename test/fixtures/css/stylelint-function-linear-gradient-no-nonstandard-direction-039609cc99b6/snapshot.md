## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,17] colon[17,18] whitespace[18,19] url[19,31|23,30] comma[31,32] whitespace[32,33] function[33,53|33,52] ident[53,55] whitespace[55,56] ident[56,62] comma[62,63] whitespace[63,64] hash[64,68|65,68]# comma[68,69] whitespace[69,70] hash[70,74|71,74] right-parenthesis[74,75] comma[75,76] whitespace[76,77] url[77,89|81,88] semicolon[89,90] whitespace[90,91] right-curly-bracket[91,92] end=92
```

## parses: tree

```
Stylesheet[0,92]
  rules: QualifiedRule[0,92] block[5,92]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations: Declaration[7,89] name="background" name[7,17] value[19,89]
      value[0]: Url[19,31] value="foo.png" value[23,30]
      value[1]: Comma[31,32] value=","
      value[2]: Whitespace[32,33] value=" "
      value[3]: Function[33,75] name="-ms-linear-gradient" name[33,52]
        value[0]: Ident[53,55] value="to"
        value[1]: Whitespace[55,56] value=" "
        value[2]: Ident[56,62] value="bottom"
        value[3]: Comma[62,63] value=","
        value[4]: Whitespace[63,64] value=" "
        value[5]: Hash[64,68] value="fff" id name[65,68]
        value[6]: Comma[68,69] value=","
        value[7]: Whitespace[69,70] value=" "
        value[8]: Hash[70,74] value="000" name[71,74]
      value[4]: Comma[75,76] value=","
      value[5]: Whitespace[76,77] value=" "
      value[6]: Url[77,89] value="bar.png" value[81,88]
```

## prints {"mode":"beautify"}: code

```
.foo {
  background:
    url(foo.png), -ms-linear-gradient(to bottom, #fff, #000), url(bar.png);
}

```

## prints {"mode":"minify"}: code

```
.foo{background:url(foo.png),-ms-linear-gradient(to bottom,#fff,#000),url(bar.png)}
```

## prints {"mode":"copy"}: code

```
.foo { background: url(foo.png), -ms-linear-gradient(to bottom, #fff, #000), url(bar.png); }
```
