## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] function[15,19|15,18] dimension[19,23|19,20|20,23]integer comma[23,24] whitespace[24,25] dimension[25,29|25,26|26,29]integer right-parenthesis[29,30] semicolon[30,31] whitespace[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[2,33]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,30] name="font-size" name[4,13] value[15,30]
      value: Function[15,30] name="min" name[15,18]
        value[0]: Dimension[19,23] name="rem" value=1 integer name[20,23] value[19,20]
        value[1]: Comma[23,24] value=","
        value[2]: Whitespace[24,25] value=" "
        value[3]: Dimension[25,29] name="rem" value=3 integer name[26,29] value[25,26]
```

## prints {"mode":"beautify"}: code

```
a {
  font-size: min(1rem, 3rem);
}

```

## prints {"mode":"minify"}: code

```
a{font-size:1rem}
```

## prints {"mode":"copy"}: code

```
a { font-size: min(1rem, 3rem); }
```
