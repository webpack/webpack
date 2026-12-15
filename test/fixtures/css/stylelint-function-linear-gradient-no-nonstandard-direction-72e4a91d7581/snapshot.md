## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,17] colon[17,18] whitespace[18,19] function[19,35|19,34] ident[35,37] whitespace[37,38] ident[38,43] whitespace[43,44] ident[44,50] comma[50,51] whitespace[51,52] hash[52,56|53,56]# comma[56,57] whitespace[57,58] hash[58,62|59,62] right-parenthesis[62,63] semicolon[63,64] whitespace[64,65] right-curly-bracket[65,66] end=66
```

## parses: tree

```
Stylesheet[0,66]
  rules: QualifiedRule[0,66] block[5,66]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations: Declaration[7,63] name="background" name[7,17] value[19,63]
      value: Function[19,63] name="linear-gradient" name[19,34]
        value[0]: Ident[35,37] value="to"
        value[1]: Whitespace[37,38] value=" "
        value[2]: Ident[38,43] value="right"
        value[3]: Whitespace[43,44] value=" "
        value[4]: Ident[44,50] value="bottom"
        value[5]: Comma[50,51] value=","
        value[6]: Whitespace[51,52] value=" "
        value[7]: Hash[52,56] value="fff" id name[53,56]
        value[8]: Comma[56,57] value=","
        value[9]: Whitespace[57,58] value=" "
        value[10]: Hash[58,62] value="000" name[59,62]
```

## prints {"mode":"beautify"}: code

```
.foo {
  background: linear-gradient(to right bottom, #fff, #000);
}

```

## prints {"mode":"minify"}: code

```
.foo{background:linear-gradient(to right bottom,#fff,#000)}
```

## prints {"mode":"copy"}: code

```
.foo { background: linear-gradient(to right bottom, #fff, #000); }
```
