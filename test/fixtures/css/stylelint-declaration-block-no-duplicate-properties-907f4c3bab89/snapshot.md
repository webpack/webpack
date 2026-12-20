## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] percentage[11,15|11,14]integer semicolon[15,16] whitespace[16,17] ident[17,22] colon[22,23] whitespace[23,24] ident[24,35] semicolon[35,36] whitespace[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[2,38]
    prelude[0]: Ident[0,1] value="p"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,15] name="width" name[4,9] value[11,15]
      value: Percentage[11,15] value=100 integer value[11,14]
    declarations[1]: Declaration[17,35] name="width" name[17,22] value[24,35]
      value: Ident[24,35] value="fit-content"
```

## prints {"mode":"beautify"}: code

```
p {
  width: 100%;
  width: fit-content;
}

```

## prints {"mode":"minify"}: code

```
p{width:100%;width:fit-content}
```

## prints {"mode":"copy"}: code

```
p { width: 100%; width: fit-content; }
```
