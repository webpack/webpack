## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,8] delim[8,9] colon[9,10] colon[10,11] ident[11,20] whitespace[20,21] left-curly-bracket[21,22] whitespace[22,23] ident[23,28] colon[28,29] whitespace[29,30] hash[30,37|31,37] semicolon[37,38] whitespace[38,39] right-curly-bracket[39,40] right-curly-bracket[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: QualifiedRule[0,42] block[2,42]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[4,41] block[6,41]
      prelude[0]: Ident[4,5] value="b"
      prelude[1]: Whitespace[5,6] value=" "
      rules: QualifiedRule[8,40] block[21,40]
        prelude[0]: Delim[8,9] value="&"
        prelude[1]: Colon[9,10] value=":"
        prelude[2]: Colon[10,11] value=":"
        prelude[3]: Ident[11,20] value="selection"
        prelude[4]: Whitespace[20,21] value=" "
        declarations: Declaration[23,37] name="color" name[23,28] value[30,37]
          value: Hash[30,37] value="64FFDA" name[31,37]
```

## prints {"mode":"beautify"}: code

```
a {
  b {
    &::selection {
      color: #64ffda;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
a{b{&::selection{color:#64ffda}}}
```

## prints {"mode":"copy"}: code

```
a { b { &::selection { color: #64FFDA; }}}
```
