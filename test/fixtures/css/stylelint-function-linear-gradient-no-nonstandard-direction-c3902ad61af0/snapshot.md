## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,17] colon[17,18] whitespace[18,19] url[19,31|23,30] comma[31,32] whitespace[32,33] function[33,54|33,53] ident[54,56] whitespace[56,57] ident[57,63] comma[63,64] whitespace[64,65] hash[65,69|66,69]# comma[69,70] whitespace[70,71] hash[71,75|72,75] right-parenthesis[75,76] semicolon[76,77] whitespace[77,78] right-curly-bracket[78,79] end=79
```

## parses: tree

```
Stylesheet[0,79]
  rules: QualifiedRule[0,79] block[5,79]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations: Declaration[7,76] name="background" name[7,17] value[19,76]
      value[0]: Url[19,31] value="foo.png" value[23,30]
      value[1]: Comma[31,32] value=","
      value[2]: Whitespace[32,33] value=" "
      value[3]: Function[33,76] name="-moz-linear-gradient" name[33,53]
        value[0]: Ident[54,56] value="to"
        value[1]: Whitespace[56,57] value=" "
        value[2]: Ident[57,63] value="bottom"
        value[3]: Comma[63,64] value=","
        value[4]: Whitespace[64,65] value=" "
        value[5]: Hash[65,69] value="fff" id name[66,69]
        value[6]: Comma[69,70] value=","
        value[7]: Whitespace[70,71] value=" "
        value[8]: Hash[71,75] value="000" name[72,75]
```

## prints {"mode":"beautify"}: code

```
.foo {
  background: url(foo.png), -moz-linear-gradient(to bottom, #fff, #000);
}

```

## prints {"mode":"minify"}: code

```
.foo{background:url(foo.png),-moz-linear-gradient(to bottom,#fff,#000)}
```

## prints {"mode":"copy"}: code

```
.foo { background: url(foo.png), -moz-linear-gradient(to bottom, #fff, #000); }
```
