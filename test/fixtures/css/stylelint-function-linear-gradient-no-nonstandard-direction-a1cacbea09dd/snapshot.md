## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,17] colon[17,18] whitespace[18,19] function[19,35|19,34] ident[35,37] whitespace[37,38] ident[38,42] whitespace[42,44] comma[44,45] whitespace[45,46] hash[46,50|47,50]# comma[50,51] whitespace[51,52] hash[52,56|53,56] right-parenthesis[56,57] semicolon[57,58] whitespace[58,59] right-curly-bracket[59,60] end=60
```

## parses: tree

```
Stylesheet[0,60]
  rules: QualifiedRule[0,60] block[5,60]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations: Declaration[7,57] name="background" name[7,17] value[19,57]
      value: Function[19,57] name="linear-gradient" name[19,34]
        value[0]: Ident[35,37] value="to"
        value[1]: Whitespace[37,38] value=" "
        value[2]: Ident[38,42] value="left"
        value[3]: Whitespace[42,44] value="  "
        value[4]: Comma[44,45] value=","
        value[5]: Whitespace[45,46] value=" "
        value[6]: Hash[46,50] value="fff" id name[47,50]
        value[7]: Comma[50,51] value=","
        value[8]: Whitespace[51,52] value=" "
        value[9]: Hash[52,56] value="000" name[53,56]
```

## prints {"mode":"beautify"}: code

```
.foo {
  background: linear-gradient(to left , #fff, #000);
}
```

## prints {"mode":"minify"}: code

```
.foo{background:linear-gradient(270deg,#fff,#000)}
```

## prints {"mode":"copy"}: code

```
.foo { background: linear-gradient(to left  , #fff, #000); }
```
