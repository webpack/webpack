## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,6] ident[6,11] colon[11,12] whitespace[12,13] hash[13,20|14,20]# semicolon[20,21] whitespace[21,22] right-curly-bracket[22,23] whitespace[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,23] block[2,23]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[6,20] name="color" name[6,11] value[13,20]
      value: Hash[13,20] value="zzzzzz" id name[14,20]
```

## prints {"mode":"beautify"}: code

```
a {
  color: #zzzzzz;
}
```

## prints {"mode":"minify"}: code

```
a{color:#zzzzzz}
```

## prints {"mode":"copy"}: code

```
a {
  color: #zzzzzz;
}

```
