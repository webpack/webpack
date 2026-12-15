## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,15] semicolon[15,16] whitespace[16,17] ident[17,27] colon[27,28] whitespace[28,29] ident[29,35] semicolon[35,36] whitespace[36,37] ident[37,47] colon[47,48] whitespace[48,49] ident[49,53] semicolon[53,54] whitespace[54,55] right-curly-bracket[55,56] end=56
```

## parses: tree

```
Stylesheet[0,56]
  rules: QualifiedRule[0,56] block[2,56]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,15] name="color" name[4,9] value[11,15]
      value: Ident[11,15] value="pink"
    declarations[1]: Declaration[17,35] name="background" name[17,27] value[29,35]
      value: Ident[29,35] value="orange"
    declarations[2]: Declaration[37,53] name="background" name[37,47] value[49,53]
      value: Ident[49,53] value="pink"
```

## prints {"mode":"beautify"}: code

```
a {
  color: pink;
  background: orange;
  background: pink;
}

```

## prints {"mode":"minify"}: code

```
a{color:pink;background:pink}
```

## prints {"mode":"copy"}: code

```
a { color: pink; background: orange; background: pink; }
```
