## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] dimension[15,19|15,17|17,19]integer comma[19,20] whitespace[20,21] dimension[21,25|21,23|23,25]integer right-parenthesis[25,26] semicolon[26,27] whitespace[27,28] ident[28,33] colon[33,34] whitespace[34,35] function[35,39|35,38] dimension[39,43|39,41|41,43]integer comma[43,44] whitespace[44,45] dimension[45,49|45,47|47,49]integer right-parenthesis[49,50] semicolon[50,51] whitespace[51,52] right-curly-bracket[52,53] end=53
```

## parses: tree

```
Stylesheet[0,53]
  rules: QualifiedRule[0,53] block[2,53]
    prelude[0]: Ident[0,1] value="p"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,26] name="width" name[4,9] value[11,26]
      value: Function[11,26] name="min" name[11,14]
        value[0]: Dimension[15,19] name="px" value=10 integer name[17,19] value[15,17]
        value[1]: Comma[19,20] value=","
        value[2]: Whitespace[20,21] value=" "
        value[3]: Dimension[21,25] name="px" value=11 integer name[23,25] value[21,23]
    declarations[1]: Declaration[28,50] name="width" name[28,33] value[35,50]
      value: Function[35,50] name="max" name[35,38]
        value[0]: Dimension[39,43] name="px" value=10 integer name[41,43] value[39,41]
        value[1]: Comma[43,44] value=","
        value[2]: Whitespace[44,45] value=" "
        value[3]: Dimension[45,49] name="px" value=11 integer name[47,49] value[45,47]
```

## prints {"mode":"beautify"}: code

```
p {
  width: min(10px, 11px);
  width: max(10px, 11px);
}

```

## prints {"mode":"minify"}: code

```
p{width:11px}
```

## prints {"mode":"copy"}: code

```
p { width: min(10px, 11px); width: max(10px, 11px); }
```
