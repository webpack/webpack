## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,17] colon[17,18] whitespace[18,19] function[19,35|19,34] ident[35,38] comma[38,39] whitespace[39,40] hash[40,44|41,44]# comma[44,45] whitespace[45,46] hash[46,50|47,50] right-parenthesis[50,51] semicolon[51,52] whitespace[52,53] right-curly-bracket[53,54] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules: QualifiedRule[0,54] block[5,54]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations: Declaration[7,51] name="background" name[7,17] value[19,51]
      value: Function[19,51] name="linear-gradient" name[19,34]
        value[0]: Ident[35,38] value="top"
        value[1]: Comma[38,39] value=","
        value[2]: Whitespace[39,40] value=" "
        value[3]: Hash[40,44] value="fff" id name[41,44]
        value[4]: Comma[44,45] value=","
        value[5]: Whitespace[45,46] value=" "
        value[6]: Hash[46,50] value="000" name[47,50]
```

## prints {"mode":"beautify"}: code

```
.foo {
  background: linear-gradient(top, #fff, #000);
}

```

## prints {"mode":"minify"}: code

```
.foo{background:linear-gradient(top,#fff,#000)}
```

## prints {"mode":"copy"}: code

```
.foo { background: linear-gradient(top, #fff, #000); }
```
