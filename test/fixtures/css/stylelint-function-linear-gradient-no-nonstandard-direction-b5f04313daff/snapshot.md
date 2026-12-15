## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,17] colon[17,18] whitespace[18,19] function[19,35|19,34] whitespace[35,37] ident[37,39] whitespace[39,40] ident[40,45] comma[45,46] whitespace[46,47] hash[47,51|48,51]# comma[51,52] whitespace[52,53] hash[53,57|54,57] right-parenthesis[57,58] semicolon[58,59] whitespace[59,60] right-curly-bracket[60,61] end=61
```

## parses: tree

```
Stylesheet[0,61]
  rules: QualifiedRule[0,61] block[5,61]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations: Declaration[7,58] name="background" name[7,17] value[19,58]
      value: Function[19,58] name="linear-gradient" name[19,34]
        value[0]: Whitespace[35,37] value="  "
        value[1]: Ident[37,39] value="to"
        value[2]: Whitespace[39,40] value=" "
        value[3]: Ident[40,45] value="right"
        value[4]: Comma[45,46] value=","
        value[5]: Whitespace[46,47] value=" "
        value[6]: Hash[47,51] value="fff" id name[48,51]
        value[7]: Comma[51,52] value=","
        value[8]: Whitespace[52,53] value=" "
        value[9]: Hash[53,57] value="000" name[54,57]
```

## prints {"mode":"beautify"}: code

```
.foo {
  background: linear-gradient(to right, #fff, #000);
}

```

## prints {"mode":"minify"}: code

```
.foo{background:linear-gradient(90deg,#fff,#000)}
```

## prints {"mode":"copy"}: code

```
.foo { background: linear-gradient(  to right, #fff, #000); }
```
