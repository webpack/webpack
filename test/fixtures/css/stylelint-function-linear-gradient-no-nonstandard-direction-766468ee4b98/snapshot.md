## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,17] colon[17,18] whitespace[18,19] function[19,40|19,39] ident[40,42] whitespace[42,43] ident[43,49] comma[49,50] whitespace[50,51] hash[51,55|52,55]# comma[55,56] whitespace[56,57] hash[57,61|58,61] whitespace[61,62] right-parenthesis[62,63] semicolon[63,64] whitespace[64,65] right-curly-bracket[65,66] end=66
```

## parses: tree

```
Stylesheet[0,66]
  rules: QualifiedRule[0,66] block[5,66]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations: Declaration[7,63] name="background" name[7,17] value[19,63]
      value: Function[19,63] name="-moz-linear-gradient" name[19,39]
        value[0]: Ident[40,42] value="to"
        value[1]: Whitespace[42,43] value=" "
        value[2]: Ident[43,49] value="bottom"
        value[3]: Comma[49,50] value=","
        value[4]: Whitespace[50,51] value=" "
        value[5]: Hash[51,55] value="fff" id name[52,55]
        value[6]: Comma[55,56] value=","
        value[7]: Whitespace[56,57] value=" "
        value[8]: Hash[57,61] value="000" name[58,61]
        value[9]: Whitespace[61,62] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo {
  background: -moz-linear-gradient(to bottom, #fff, #000);
}

```

## prints {"mode":"minify"}: code

```
.foo{background:-moz-linear-gradient(to bottom,#fff,#000)}
```

## prints {"mode":"copy"}: code

```
.foo { background: -moz-linear-gradient(to bottom, #fff, #000 ); }
```
