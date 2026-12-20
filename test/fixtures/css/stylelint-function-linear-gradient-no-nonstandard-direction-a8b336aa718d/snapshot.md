## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,17] colon[17,18] whitespace[18,19] function[19,35|19,34] ident[35,37] whitespace[37,38] ident[38,41] whitespace[41,42] ident[42,45] comma[45,46] whitespace[46,47] hash[47,51|48,51]# comma[51,52] whitespace[52,53] hash[53,57|54,57] right-parenthesis[57,58] semicolon[58,59] whitespace[59,60] right-curly-bracket[60,61] end=61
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
        value[0]: Ident[35,37] value="to"
        value[1]: Whitespace[37,38] value=" "
        value[2]: Ident[38,41] value="top"
        value[3]: Whitespace[41,42] value=" "
        value[4]: Ident[42,45] value="top"
        value[5]: Comma[45,46] value=","
        value[6]: Whitespace[46,47] value=" "
        value[7]: Hash[47,51] value="fff" id name[48,51]
        value[8]: Comma[51,52] value=","
        value[9]: Whitespace[52,53] value=" "
        value[10]: Hash[53,57] value="000" name[54,57]
```

## prints {"mode":"beautify"}: code

```
.foo {
  background: linear-gradient(to top top, #fff, #000);
}

```

## prints {"mode":"minify"}: code

```
.foo{background:linear-gradient(to top top,#fff,#000)}
```

## prints {"mode":"copy"}: code

```
.foo { background: linear-gradient(to top top, #fff, #000); }
```
