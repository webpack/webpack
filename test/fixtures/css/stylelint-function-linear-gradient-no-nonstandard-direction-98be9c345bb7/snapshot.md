## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,17] colon[17,18] whitespace[18,19] url[19,31|23,30] comma[31,32] whitespace[32,33] function[33,57|33,56] ident[57,63] comma[63,64] whitespace[64,65] hash[65,69|66,69]# comma[69,70] whitespace[70,71] hash[71,75|72,75] whitespace[75,76] right-parenthesis[76,77] comma[77,78] whitespace[78,79] url[79,91|83,90] semicolon[91,92] whitespace[92,93] right-curly-bracket[93,94] end=94
```

## parses: tree

```
Stylesheet[0,94]
  rules: QualifiedRule[0,94] block[5,94]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations: Declaration[7,91] name="background" name[7,17] value[19,91]
      value[0]: Url[19,31] value="foo.png" value[23,30]
      value[1]: Comma[31,32] value=","
      value[2]: Whitespace[32,33] value=" "
      value[3]: Function[33,77] name="-webkit-linear-gradient" name[33,56]
        value[0]: Ident[57,63] value="bottom"
        value[1]: Comma[63,64] value=","
        value[2]: Whitespace[64,65] value=" "
        value[3]: Hash[65,69] value="fff" id name[66,69]
        value[4]: Comma[69,70] value=","
        value[5]: Whitespace[70,71] value=" "
        value[6]: Hash[71,75] value="000" name[72,75]
        value[7]: Whitespace[75,76] value=" "
      value[4]: Comma[77,78] value=","
      value[5]: Whitespace[78,79] value=" "
      value[6]: Url[79,91] value="bar.png" value[83,90]
```

## prints {"mode":"beautify"}: code

```
.foo {
  background:
    url(foo.png), -webkit-linear-gradient(bottom, #fff, #000), url(bar.png);
}

```

## prints {"mode":"minify"}: code

```
.foo{background:url(foo.png),-webkit-linear-gradient(bottom,#fff,#000),url(bar.png)}
```

## prints {"mode":"copy"}: code

```
.foo { background: url(foo.png), -webkit-linear-gradient(bottom, #fff, #000 ), url(bar.png); }
```
