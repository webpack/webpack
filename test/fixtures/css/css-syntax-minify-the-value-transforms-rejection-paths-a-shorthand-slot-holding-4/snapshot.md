## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] hash[13,17|14,17]# whitespace[17,18] ident[18,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[1,23]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,22] name="background" name[2,12] value[13,22]
      value[0]: Hash[13,17] value="fff" id name[14,17]
      value[1]: Whitespace[17,18] value=" "
      value[2]: Ident[18,22] value="none"
```

## prints {"mode":"beautify"}: code

```
a {
  background: #fff none;
}

```

## prints {"mode":"minify"}: code

```
a{background:#fff}
```

## prints {"mode":"copy"}: code

```
a{background:#fff none}
```
