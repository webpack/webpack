## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] dimension[11,14|11,12|12,14]integer semicolon[14,15] whitespace[15,16] right-curly-bracket[16,17] whitespace[17,18] ident[18,19] whitespace[19,20] left-curly-bracket[20,21] whitespace[21,22] ident[22,27] colon[27,28] whitespace[28,29] function[29,33|29,32] percentage[33,36|33,35]integer comma[36,37] whitespace[37,38] dimension[38,42|38,40|40,42]integer right-parenthesis[42,43] semicolon[43,44] whitespace[44,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules[0]: QualifiedRule[0,17] block[2,17]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,14] name="width" name[4,9] value[11,14]
      value: Dimension[11,14] name="px" value=1 integer name[12,14] value[11,12]
  rules[1]: QualifiedRule[18,46] block[20,46]
    prelude[0]: Ident[18,19] value="b"
    prelude[1]: Whitespace[19,20] value=" "
    declarations: Declaration[22,43] name="width" name[22,27] value[29,43]
      value: Function[29,43] name="min" name[29,32]
        value[0]: Percentage[33,36] value=50 integer value[33,35]
        value[1]: Comma[36,37] value=","
        value[2]: Whitespace[37,38] value=" "
        value[3]: Dimension[38,42] name="px" value=10 integer name[40,42] value[38,40]
```

## prints {"mode":"beautify"}: code

```
a {
  width: 1px;
}
b {
  width: min(50%, 10px);
}

```

## prints {"mode":"minify"}: code

```
a{width:1px}b{width:min(50%,10px)}
```

## prints {"mode":"copy"}: code

```
a { width: 1px; } b { width: min(50%, 10px); }
```
