## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] function[16,20|16,19] string[20,54|21,53] right-parenthesis[54,55] semicolon[55,56] whitespace[56,57] right-curly-bracket[57,58] end=58
```

## parses: tree

```
Stylesheet[0,58]
  rules: QualifiedRule[0,58] block[2,58]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,55] name="background" name[4,14] value[16,55]
      value: Function[16,55] name="url" name[16,19]
        value: String[20,54] value="https://www.example.com/file.jpg" value[21,53]
```

## prints {"mode":"beautify"}: code

```
a {
  background: url("https://www.example.com/file.jpg");
}

```

## prints {"mode":"minify"}: code

```
a{background:url(https://www.example.com/file.jpg)}
```

## prints {"mode":"copy"}: code

```
a { background: url("https://www.example.com/file.jpg"); }
```
