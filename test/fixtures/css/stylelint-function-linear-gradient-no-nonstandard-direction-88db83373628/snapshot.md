## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,17] colon[17,18] whitespace[18,19] function[19,35|19,34] number[35,37]integer comma[37,38] whitespace[38,39] hash[39,43|40,43]# comma[43,44] whitespace[44,45] hash[45,49|46,49] right-parenthesis[49,50] semicolon[50,51] whitespace[51,52] right-curly-bracket[52,53] end=53
```

## parses: tree

```
Stylesheet[0,53]
  rules: QualifiedRule[0,53] block[5,53]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations: Declaration[7,50] name="background" name[7,17] value[19,50]
      value: Function[19,50] name="linear-gradient" name[19,34]
        value[0]: Number[35,37] value=45 integer value[35,37]
        value[1]: Comma[37,38] value=","
        value[2]: Whitespace[38,39] value=" "
        value[3]: Hash[39,43] value="fff" id name[40,43]
        value[4]: Comma[43,44] value=","
        value[5]: Whitespace[44,45] value=" "
        value[6]: Hash[45,49] value="000" name[46,49]
```

## prints {"mode":"beautify"}: code

```
.foo {
  background: linear-gradient(45, #fff, #000);
}

```

## prints {"mode":"minify"}: code

```
.foo{background:linear-gradient(45,#fff,#000)}
```

## prints {"mode":"copy"}: code

```
.foo { background: linear-gradient(45, #fff, #000); }
```
