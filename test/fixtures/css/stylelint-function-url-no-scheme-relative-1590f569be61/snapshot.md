## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] function[16,20|16,19] whitespace[20,21] string[21,49|22,48] whitespace[49,50] right-parenthesis[50,51] semicolon[51,52] whitespace[52,53] right-curly-bracket[53,54] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules: QualifiedRule[0,54] block[2,54]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,51] name="background" name[4,14] value[16,51]
      value: Function[16,51] name="url" name[16,19]
        value[0]: Whitespace[20,21] value=" "
        value[1]: String[21,49] value="//www.example.org/file.jpg" value[22,48]
        value[2]: Whitespace[49,50] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
  background: url("//www.example.org/file.jpg");
}

```

## prints {"mode":"minify"}: code

```
a{background:url(//www.example.org/file.jpg)}
```

## prints {"mode":"copy"}: code

```
a { background: url( "//www.example.org/file.jpg" ); }
```
