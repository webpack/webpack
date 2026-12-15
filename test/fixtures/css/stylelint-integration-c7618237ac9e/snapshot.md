## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] hash[11,18|12,18]# comment[18,27|20,25|18,20]/* semicolon[27,28] whitespace[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[2,30]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,27] name="color" name[4,9] value[11,18]
      value: Hash[11,18] value="ffffff" id name[12,18]
```

## prints {"mode":"beautify"}: code

```
a {
  color: #ffffff /* foo */;
}

```

## prints {"mode":"minify"}: code

```
a{color:#fff}
```

## prints {"mode":"copy"}: code

```
a { color: #ffffff/* foo */; }
```
