## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] function[12,16|12,15] string[16,25|17,24] right-parenthesis[25,26] semicolon[26,27] whitespace[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[2,29]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,26] name="cursor" name[4,10] value[12,26]
      value: Function[12,26] name="url" name[12,15]
        value: String[16,25] value="foo.png" value[17,24]
```

## prints {"mode":"beautify"}: code

```
a {
  cursor: url("foo.png");
}

```

## prints {"mode":"minify"}: code

```
a{cursor:url(foo.png)}
```

## prints {"mode":"copy"}: code

```
a { cursor: url("foo.png"); }
```
