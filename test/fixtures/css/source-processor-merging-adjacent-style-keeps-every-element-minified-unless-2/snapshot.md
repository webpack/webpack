## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] ident[3,8] colon[8,9] whitespace[9,10] hash[10,17|11,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[2,18]
    prelude[0]: Ident[0,1] value="b"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[3,17] name="color" name[3,8] value[10,17]
      value: Hash[10,17] value="0000ff" name[11,17]
```

## prints {"mode":"beautify"}: code

```
b {
  color: #0000ff;
}

```

## prints {"mode":"minify"}: code

```
b{color:#00f}
```

## prints {"mode":"copy"}: code

```
b {color: #0000ff}
```
