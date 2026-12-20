## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] hash[11,15|12,15]# semicolon[15,16] whitespace[16,17] ident[17,27] colon[27,28] whitespace[28,29] hash[29,33|30,33] semicolon[33,34] whitespace[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[2,36]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,15] name="color" name[4,9] value[11,15]
      value: Hash[11,15] value="FFF" id name[12,15]
    declarations[1]: Declaration[17,33] name="background" name[17,27] value[29,33]
      value: Hash[29,33] value="000" name[30,33]
```

## prints {"mode":"beautify"}: code

```
a {
  color: #fff;
  background: #000;
}

```

## prints {"mode":"minify"}: code

```
a{color:#fff;background:#000}
```

## prints {"mode":"copy"}: code

```
a { color: #FFF; background: #000; }
```
