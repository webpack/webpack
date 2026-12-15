## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,8] delim[8,9] ident[9,28] whitespace[28,29] left-curly-bracket[29,30] whitespace[30,31] ident[31,36] colon[36,37] whitespace[37,38] hash[38,45|39,45] semicolon[45,46] whitespace[46,47] right-curly-bracket[47,48] right-curly-bracket[48,49] right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: QualifiedRule[0,50] block[2,50]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[4,49] block[6,49]
      prelude[0]: Ident[4,5] value="b"
      prelude[1]: Whitespace[5,6] value=" "
      rules: QualifiedRule[8,48] block[29,48]
        prelude[0]: Delim[8,9] value="."
        prelude[1]: Ident[9,28] value="not-ignore-selector"
        prelude[2]: Whitespace[28,29] value=" "
        declarations: Declaration[31,45] name="color" name[31,36] value[38,45]
          value: Hash[38,45] value="64FFDA" name[39,45]
```

## prints {"mode":"beautify"}: code

```
a {
  b {
    .not-ignore-selector {
      color: #64ffda;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
a{b{.not-ignore-selector{color:#64ffda}}}
```

## prints {"mode":"copy"}: code

```
a { b { .not-ignore-selector { color: #64FFDA; }}}
```
