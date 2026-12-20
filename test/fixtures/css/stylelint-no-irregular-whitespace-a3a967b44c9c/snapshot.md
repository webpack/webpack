## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,18] colon[18,19] whitespace[19,20] string[20,26|21,25] whitespace[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[2,28]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,27] name="animation-name" name[4,18] value[20,26]
      value: String[20,26] value="ba r" value[21,25]
```

## prints {"mode":"beautify"}: code

```
a {
  animation-name: "ba r";
}

```

## prints {"mode":"minify"}: code

```
a{animation-name:"ba r"}
```

## prints {"mode":"copy"}: code

```
a { animation-name: 'ba r' }
```
