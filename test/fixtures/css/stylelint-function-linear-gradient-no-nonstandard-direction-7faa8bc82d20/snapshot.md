## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,17] colon[17,18] whitespace[18,19] function[19,35|19,34] number[35,39]number comma[39,40] whitespace[40,41] hash[41,45|42,45]# comma[45,46] whitespace[46,47] hash[47,51|48,51] right-parenthesis[51,52] semicolon[52,53] whitespace[53,54] right-curly-bracket[54,55] end=55
```

## parses: tree

```
Stylesheet[0,55]
  rules: QualifiedRule[0,55] block[5,55]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations: Declaration[7,52] name="background" name[7,17] value[19,52]
      value: Function[19,52] name="linear-gradient" name[19,34]
        value[0]: Number[35,39] value=0.25 value[35,39]
        value[1]: Comma[39,40] value=","
        value[2]: Whitespace[40,41] value=" "
        value[3]: Hash[41,45] value="fff" id name[42,45]
        value[4]: Comma[45,46] value=","
        value[5]: Whitespace[46,47] value=" "
        value[6]: Hash[47,51] value="000" name[48,51]
```

## prints {"mode":"beautify"}: code

```
.foo {
  background: linear-gradient(0.25, #fff, #000);
}

```

## prints {"mode":"minify"}: code

```
.foo{background:linear-gradient(.25,#fff,#000)}
```

## prints {"mode":"copy"}: code

```
.foo { background: linear-gradient(0.25, #fff, #000); }
```
