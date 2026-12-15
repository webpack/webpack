## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] function[16,20|16,19] string[20,39|21,38] right-parenthesis[39,40] semicolon[40,41] whitespace[41,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: QualifiedRule[0,43] block[2,43]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,40] name="background" name[4,14] value[16,40]
      value: Function[16,40] name="url" name[16,19]
        value: String[20,39] value="/path/to/file.jpg" value[21,38]
```

## prints {"mode":"beautify"}: code

```
a {
  background: url("/path/to/file.jpg");
}

```

## prints {"mode":"minify"}: code

```
a{background:url(/path/to/file.jpg)}
```

## prints {"mode":"copy"}: code

```
a { background: url('/path/to/file.jpg'); }
```
