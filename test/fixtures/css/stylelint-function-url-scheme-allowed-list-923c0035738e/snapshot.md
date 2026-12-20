## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,20] colon[20,21] whitespace[21,22] function[22,26|22,25] string[26,52|27,51] right-parenthesis[52,53] semicolon[53,54] whitespace[54,55] right-curly-bracket[55,56] end=56
```

## parses: tree

```
Stylesheet[0,56]
  rules: QualifiedRule[0,56] block[2,56]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,53] name="background-image" name[4,20] value[22,53]
      value: Function[22,53] name="url" name[22,25]
        value: String[26,52] value="https://example.com:3000" value[27,51]
```

## prints {"mode":"beautify"}: code

```
a {
  background-image: url("https://example.com:3000");
}

```

## prints {"mode":"minify"}: code

```
a{background-image:url(https://example.com:3000)}
```

## prints {"mode":"copy"}: code

```
a { background-image: url('https://example.com:3000'); }
```
