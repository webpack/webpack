## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,17] semicolon[17,18] whitespace[18,19] ident[19,36] colon[36,37] whitespace[37,38] function[38,44|38,43] number[44,45]integer right-parenthesis[45,46] semicolon[46,47] whitespace[47,48] right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules: QualifiedRule[0,49] block[2,49]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,17] name="color" name[4,9] value[11,17]
      value: Ident[11,17] value="orange"
    declarations[1]: Declaration[19,46] name="-webkit-transform" name[19,36] value[38,46]
      value: Function[38,46] name="scale" name[38,43]
        value: Number[44,45] value=1 integer value[44,45]
```

## prints {"mode":"beautify"}: code

```
a {
  color: orange;
  -webkit-transform: scale(1);
}

```

## prints {"mode":"minify"}: code

```
a{color:orange;-webkit-transform:scale(1)}
```

## prints {"mode":"copy"}: code

```
a { color: orange; -webkit-transform: scale(1); }
```
