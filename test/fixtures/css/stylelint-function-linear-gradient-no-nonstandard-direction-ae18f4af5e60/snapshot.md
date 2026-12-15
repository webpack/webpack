## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,17] colon[17,18] whitespace[18,19] function[19,40|19,39] ident[40,46] comma[46,47] whitespace[47,48] hash[48,52|49,52]# comma[52,53] whitespace[53,54] hash[54,58|55,58] whitespace[58,59] right-parenthesis[59,60] comma[60,61] whitespace[61,62] url[62,74|66,73] semicolon[74,75] whitespace[75,76] right-curly-bracket[76,77] end=77
```

## parses: tree

```
Stylesheet[0,77]
  rules: QualifiedRule[0,77] block[5,77]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations: Declaration[7,74] name="background" name[7,17] value[19,74]
      value[0]: Function[19,60] name="-moz-linear-gradient" name[19,39]
        value[0]: Ident[40,46] value="bottom"
        value[1]: Comma[46,47] value=","
        value[2]: Whitespace[47,48] value=" "
        value[3]: Hash[48,52] value="fff" id name[49,52]
        value[4]: Comma[52,53] value=","
        value[5]: Whitespace[53,54] value=" "
        value[6]: Hash[54,58] value="000" name[55,58]
        value[7]: Whitespace[58,59] value=" "
      value[1]: Comma[60,61] value=","
      value[2]: Whitespace[61,62] value=" "
      value[3]: Url[62,74] value="foo.png" value[66,73]
```

## prints {"mode":"beautify"}: code

```
.foo {
  background: -moz-linear-gradient(bottom, #fff, #000), url(foo.png);
}

```

## prints {"mode":"minify"}: code

```
.foo{background:-moz-linear-gradient(bottom,#fff,#000),url(foo.png)}
```

## prints {"mode":"copy"}: code

```
.foo { background: -moz-linear-gradient(bottom, #fff, #000 ), url(foo.png); }
```
