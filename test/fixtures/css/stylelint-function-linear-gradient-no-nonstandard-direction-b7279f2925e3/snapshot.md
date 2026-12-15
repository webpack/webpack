## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,17] colon[17,18] whitespace[18,19] function[19,38|19,37] ident[38,40] whitespace[40,41] ident[41,47] comma[47,48] whitespace[48,49] hash[49,53|50,53]# comma[53,54] whitespace[54,55] hash[55,59|56,59] whitespace[59,60] right-parenthesis[60,61] semicolon[61,62] whitespace[62,63] right-curly-bracket[63,64] end=64
```

## parses: tree

```
Stylesheet[0,64]
  rules: QualifiedRule[0,64] block[5,64]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations: Declaration[7,61] name="background" name[7,17] value[19,61]
      value: Function[19,61] name="-o-linear-gradient" name[19,37]
        value[0]: Ident[38,40] value="to"
        value[1]: Whitespace[40,41] value=" "
        value[2]: Ident[41,47] value="bottom"
        value[3]: Comma[47,48] value=","
        value[4]: Whitespace[48,49] value=" "
        value[5]: Hash[49,53] value="fff" id name[50,53]
        value[6]: Comma[53,54] value=","
        value[7]: Whitespace[54,55] value=" "
        value[8]: Hash[55,59] value="000" name[56,59]
        value[9]: Whitespace[59,60] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo {
  background: -o-linear-gradient(to bottom, #fff, #000);
}

```

## prints {"mode":"minify"}: code

```
.foo{background:-o-linear-gradient(to bottom,#fff,#000)}
```

## prints {"mode":"copy"}: code

```
.foo { background: -o-linear-gradient(to bottom, #fff, #000 ); }
```
