## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] number[16,17]integer whitespace[17,18] dimension[18,21|18,19|19,21]integer whitespace[21,22] dimension[22,25|22,23|23,25]integer whitespace[25,26] number[26,27]integer whitespace[27,28] function[28,33|28,32] hash[33,40|34,40]# comma[40,41] whitespace[41,42] number[42,45]number right-parenthesis[45,46] semicolon[46,47] whitespace[47,48] right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules: QualifiedRule[0,49] block[2,49]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,46] name="box-shadow" name[4,14] value[16,46]
      value[0]: Number[16,17] value=0 integer value[16,17]
      value[1]: Whitespace[17,18] value=" "
      value[2]: Dimension[18,21] name="px" value=4 integer name[19,21] value[18,19]
      value[3]: Whitespace[21,22] value=" "
      value[4]: Dimension[22,25] name="px" value=8 integer name[23,25] value[22,23]
      value[5]: Whitespace[25,26] value=" "
      value[6]: Number[26,27] value=0 integer value[26,27]
      value[7]: Whitespace[27,28] value=" "
      value[8]: Function[28,46] name="rgba" name[28,32]
        value[0]: Hash[33,40] value="ff611d" id name[34,40]
        value[1]: Comma[40,41] value=","
        value[2]: Whitespace[41,42] value=" "
        value[3]: Number[42,45] value=0.5 value[42,45]
```

## prints {"mode":"beautify"}: code

```
a {
  box-shadow: 0 4px 8px 0 rgba(#ff611d, 0.5);
}

```

## prints {"mode":"minify"}: code

```
a{box-shadow:0 4px 8px rgba(#ff611d,.5)}
```

## prints {"mode":"copy"}: code

```
a { box-shadow: 0 4px 8px 0 rgba(#ff611d, 0.5); }
```
