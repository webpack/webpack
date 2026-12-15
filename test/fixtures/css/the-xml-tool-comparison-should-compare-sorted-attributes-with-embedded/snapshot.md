## tokenizes: tokens

```
ident[0,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,11] colon[11,12] whitespace[12,13] hash[13,20|14,20]# whitespace[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[5,22]
    prelude[0]: Ident[0,4] value="path"
    prelude[1]: Whitespace[4,5] value=" "
    declarations: Declaration[7,21] name="fill" name[7,11] value[13,20]
      value: Hash[13,20] value="ff0000" id name[14,20]
```

## prints {"mode":"beautify"}: code

```
path {
  fill: #ff0000;
}

```

## prints {"mode":"minify"}: code

```
path{fill:red}
```

## prints {"mode":"copy"}: code

```
path { fill: #ff0000 }
```
