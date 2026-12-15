## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] function[16,20|16,19] string[20,53|21,52] right-parenthesis[53,54] semicolon[54,55] whitespace[55,56] right-curly-bracket[56,57] end=57
```

## parses: tree

```
Stylesheet[0,57]
  rules: QualifiedRule[0,57] block[2,57]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,54] name="background" name[4,14] value[16,54]
      value: Function[16,54] name="url" name[16,19]
        value: String[20,53] value="http://www.example.com/file.jpg" value[21,52]
```

## prints {"mode":"beautify"}: code

```
a {
  background: url("http://www.example.com/file.jpg");
}

```

## prints {"mode":"minify"}: code

```
a{background:url(http://www.example.com/file.jpg)}
```

## prints {"mode":"copy"}: code

```
a { background: url("http://www.example.com/file.jpg"); }
```
