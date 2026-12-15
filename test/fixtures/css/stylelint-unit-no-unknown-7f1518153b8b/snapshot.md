## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,7] colon[7,8] whitespace[8,9] function[9,14|9,13] number[14,15]integer delim[15,16] dimension[16,20|16,18|18,20]integer right-parenthesis[20,21] semicolon[21,22] whitespace[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[2,24]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,21] name="top" name[4,7] value[9,21]
      value: Function[9,21] name="calc" name[9,13]
        value[0]: Number[14,15] value=2 integer value[14,15]
        value[1]: Delim[15,16] value="*"
        value[2]: Dimension[16,20] name="px" value=10 integer name[18,20] value[16,18]
```

## prints {"mode":"beautify"}: code

```
a {
  top: calc(2 * 10px);
}

```

## prints {"mode":"minify"}: code

```
a{top:20px}
```

## prints {"mode":"copy"}: code

```
a { top: calc(2*10px); }
```
