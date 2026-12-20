## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,16|11,15] dimension[16,20|16,18|18,20]integer whitespace[20,21] delim[21,22] whitespace[22,23] percentage[23,26|23,25]integer right-parenthesis[26,27] semicolon[27,28] whitespace[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[2,30]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,27] name="width" name[4,9] value[11,27]
      value: Function[11,27] name="calc" name[11,15]
        value[0]: Dimension[16,20] name="em" value=10 integer name[18,20] value[16,18]
        value[1]: Whitespace[20,21] value=" "
        value[2]: Delim[21,22] value="+"
        value[3]: Whitespace[22,23] value=" "
        value[4]: Percentage[23,26] value=10 integer value[23,25]
```

## prints {"mode":"beautify"}: code

```
a {
  width: calc(10em + 10%);
}

```

## prints {"mode":"minify"}: code

```
a{width:calc(10em + 10%)}
```

## prints {"mode":"copy"}: code

```
a { width: calc(10em + 10%); }
```
