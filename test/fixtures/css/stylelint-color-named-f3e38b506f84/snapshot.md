## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] hash[15,22|16,22]# comma[22,23] ident[23,28] comma[28,29] hash[29,36|30,36] semicolon[36,37] whitespace[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[2,39]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,36] name="background" name[4,14] value[15,36]
      value[0]: Hash[15,22] value="cccccc" id name[16,22]
      value[1]: Comma[22,23] value=","
      value[2]: Ident[23,28] value="white"
      value[3]: Comma[28,29] value=","
      value[4]: Hash[29,36] value="12345a" name[30,36]
```

## prints {"mode":"beautify"}: code

```
a {
  background: #cccccc, white, #12345a;
}

```

## prints {"mode":"minify"}: code

```
a{background:#ccc,#fff,#12345a}
```

## prints {"mode":"copy"}: code

```
a { background:#cccccc,white,#12345a; }
```
