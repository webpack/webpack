## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,17|11,16] dimension[17,20|17,18|18,20]integer comma[20,21] whitespace[21,22] dimension[22,25|22,23|23,25]integer right-parenthesis[25,26] semicolon[26,27] whitespace[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[2,29]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,26] name="width" name[4,9] value[11,26]
      value: Function[11,26] name="hypot" name[11,16]
        value[0]: Dimension[17,20] name="px" value=3 integer name[18,20] value[17,18]
        value[1]: Comma[20,21] value=","
        value[2]: Whitespace[21,22] value=" "
        value[3]: Dimension[22,25] name="px" value=4 integer name[23,25] value[22,23]
```

## prints {"mode":"beautify"}: code

```
a {
  width: hypot(3px, 4px);
}

```

## prints {"mode":"minify"}: code

```
a{width:5px}
```

## prints {"mode":"copy"}: code

```
a { width: hypot(3px, 4px); }
```
