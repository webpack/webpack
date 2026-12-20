## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] dimension[15,19|15,17|17,19]integer comma[19,20] whitespace[20,21] dimension[21,25|21,23|23,25]integer right-parenthesis[25,26] semicolon[26,27] whitespace[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[2,29]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,26] name="width" name[4,9] value[11,26]
      value: Function[11,26] name="max" name[11,14]
        value[0]: Dimension[15,19] name="px" value=10 integer name[17,19] value[15,17]
        value[1]: Comma[19,20] value=","
        value[2]: Whitespace[20,21] value=" "
        value[3]: Dimension[21,25] name="px" value=20 integer name[23,25] value[21,23]
```

## prints {"mode":"beautify"}: code

```
a {
  width: max(10px, 20px);
}

```

## prints {"mode":"minify"}: code

```
a{width:20px}
```

## prints {"mode":"copy"}: code

```
a { width: max(10px, 20px); }
```
