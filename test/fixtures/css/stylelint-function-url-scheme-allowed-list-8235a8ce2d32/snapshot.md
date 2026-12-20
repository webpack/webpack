## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,20] colon[20,21] whitespace[21,22] function[22,26|22,25] string[26,46|27,45] right-parenthesis[46,47] semicolon[47,48] whitespace[48,49] right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: QualifiedRule[0,50] block[2,50]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,47] name="background-image" name[4,20] value[22,47]
      value: Function[22,47] name="url" name[22,25]
        value: String[26,46] value="//example.com:3000" value[27,45]
```

## prints {"mode":"beautify"}: code

```
a {
  background-image: url("//example.com:3000");
}

```

## prints {"mode":"minify"}: code

```
a{background-image:url(//example.com:3000)}
```

## prints {"mode":"copy"}: code

```
a { background-image: url('//example.com:3000'); }
```
