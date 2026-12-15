## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] dimension[15,18|15,16|16,18]integer comma[18,19] whitespace[19,20] percentage[20,22|20,21]integer right-parenthesis[22,23] semicolon[23,24] whitespace[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[2,26]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,23] name="color" name[4,9] value[11,23]
      value: Function[11,23] name="min" name[11,14]
        value[0]: Dimension[15,18] name="px" value=1 integer name[16,18] value[15,16]
        value[1]: Comma[18,19] value=","
        value[2]: Whitespace[19,20] value=" "
        value[3]: Percentage[20,22] value=2 integer value[20,21]
```

## prints {"mode":"beautify"}: code

```
a {
  color: min(1px, 2%);
}

```

## prints {"mode":"minify"}: code

```
a{color:min(1px,2%)}
```

## prints {"mode":"copy"}: code

```
a { color: min(1px, 2%); }
```
