## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] string[10,16|11,15] right-curly-bracket[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,24] colon[24,25] hash[25,29|26,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules[0]: QualifiedRule[0,17] block[1,17]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,16] name="content" name[2,9] value[10,16]
      value: String[10,16] value="x\"y" value[11,15]
  rules[1]: QualifiedRule[17,30] block[18,30]
    prelude: Ident[17,18] value="b"
    declarations: Declaration[19,29] name="color" name[19,24] value[25,29]
      value: Hash[25,29] value="00f" name[26,29]
```

## prints {"mode":"beautify"}: code

```
a {
  content: 'x"y';
}
b {
  color: #00f;
}

```

## prints {"mode":"minify"}: code

```
a{content:'x"y'}b{color:#00f}
```

## prints {"mode":"copy"}: code

```
a{content:"x\"y"}b{color:#00f}
```
