## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,17] colon[17,18] whitespace[18,19] function[19,35|19,34] hash[35,39|36,39]# comma[39,40] whitespace[40,41] hash[41,45|42,45] right-parenthesis[45,46] semicolon[46,47] whitespace[47,48] right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules: QualifiedRule[0,49] block[5,49]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations: Declaration[7,46] name="background" name[7,17] value[19,46]
      value: Function[19,46] name="linear-gradient" name[19,34]
        value[0]: Hash[35,39] value="fff" id name[36,39]
        value[1]: Comma[39,40] value=","
        value[2]: Whitespace[40,41] value=" "
        value[3]: Hash[41,45] value="000" name[42,45]
```

## prints {"mode":"beautify"}: code

```
.foo {
  background: linear-gradient(#fff, #000);
}

```

## prints {"mode":"minify"}: code

```
.foo{background:linear-gradient(#fff,#000)}
```

## prints {"mode":"copy"}: code

```
.foo { background: linear-gradient(#fff, #000); }
```
