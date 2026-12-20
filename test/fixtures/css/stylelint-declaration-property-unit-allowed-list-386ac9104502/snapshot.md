## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,20] colon[20,21] whitespace[21,22] function[22,26|22,25] string[26,55|27,54] right-parenthesis[55,56] semicolon[56,57] whitespace[57,58] right-curly-bracket[58,59] end=59
```

## parses: tree

```
Stylesheet[0,59]
  rules: QualifiedRule[0,59] block[2,59]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,56] name="background-image" name[4,20] value[22,56]
      value: Function[22,56] name="url" name[22,25]
        value: String[26,55] value="https://example.com/img.png" value[27,54]
```

## prints {"mode":"beautify"}: code

```
a {
  background-image: url("https://example.com/img.png");
}

```

## prints {"mode":"minify"}: code

```
a{background-image:url(https://example.com/img.png)}
```

## prints {"mode":"copy"}: code

```
a { background-image: url("https://example.com/img.png"); }
```
