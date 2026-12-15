## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] hash[11,18|12,18]# semicolon[18,19] whitespace[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[2,21]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,18] name="color" name[4,9] value[11,18]
      value: Hash[11,18] value="ABABAB" id name[12,18]
```

## prints {"mode":"beautify"}: code

```
a {
  color: #ababab;
}

```

## prints {"mode":"minify"}: code

```
a{color:#ababab}
```

## prints {"mode":"copy"}: code

```
a { color: #ABABAB; }
```
