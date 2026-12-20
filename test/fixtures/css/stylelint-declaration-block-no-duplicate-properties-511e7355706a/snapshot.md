## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,15] semicolon[15,16] whitespace[16,17] ident[17,27] colon[27,28] whitespace[28,29] ident[29,35] semicolon[35,36] whitespace[36,37] ident[37,47] colon[47,48] whitespace[48,49] ident[49,54] semicolon[54,55] whitespace[55,56] right-curly-bracket[56,57] end=57
```

## parses: tree

```
Stylesheet[0,57]
  rules: QualifiedRule[0,57] block[2,57]
    prelude[0]: Ident[0,1] value="p"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,15] name="color" name[4,9] value[11,15]
      value: Ident[11,15] value="pink"
    declarations[1]: Declaration[17,35] name="background" name[17,27] value[29,35]
      value: Ident[29,35] value="orange"
    declarations[2]: Declaration[37,54] name="background" name[37,47] value[49,54]
      value: Ident[49,54] value="white"
```

## prints {"mode":"beautify"}: code

```
p {
  color: pink;
  background: orange;
  background: white;
}

```

## prints {"mode":"minify"}: code

```
p{color:pink;background:#fff}
```

## prints {"mode":"copy"}: code

```
p { color: pink; background: orange; background: white; }
```
