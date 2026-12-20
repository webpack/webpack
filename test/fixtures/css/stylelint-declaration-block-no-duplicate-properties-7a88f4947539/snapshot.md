## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,14] semicolon[14,15] whitespace[15,16] ident[16,26] colon[26,27] whitespace[27,28] ident[28,34] semicolon[34,35] whitespace[35,36] ident[36,41] colon[41,42] whitespace[42,43] ident[43,47] semicolon[47,48] whitespace[48,49] right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: QualifiedRule[0,50] block[2,50]
    prelude[0]: Ident[0,1] value="p"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,14] name="color" name[4,9] value[11,14]
      value: Ident[11,14] value="red"
    declarations[1]: Declaration[16,34] name="background" name[16,26] value[28,34]
      value: Ident[28,34] value="orange"
    declarations[2]: Declaration[36,47] name="color" name[36,41] value[43,47]
      value: Ident[43,47] value="blue"
```

## prints {"mode":"beautify"}: code

```
p {
  color: red;
  background: orange;
  color: blue;
}

```

## prints {"mode":"minify"}: code

```
p{color:blue;background:orange}
```

## prints {"mode":"copy"}: code

```
p { color: red; background: orange; color: blue; }
```
