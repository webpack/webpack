## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] function[16,25|16,24] right-parenthesis[25,26] semicolon[26,27] whitespace[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[2,29]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,26] name="background" name[4,14] value[16,26]
      value: Function[16,26] name="some-url" name[16,24]
```

## prints {"mode":"beautify"}: code

```
a {
  background: some-url();
}

```

## prints {"mode":"minify"}: code

```
a{background:some-url()}
```

## prints {"mode":"copy"}: code

```
a { background: some-url(); }
```
