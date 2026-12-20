## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] hash[11,18|12,18]# whitespace[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[2,20]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,19] name="color" name[4,9] value[11,18]
      value: Hash[11,18] value="FFFFFF" id name[12,18]
```

## prints {"mode":"beautify"}: code

```
a {
  color: #ffffff;
}

```

## prints {"mode":"minify"}: code

```
a{color:#fff}
```

## prints {"mode":"copy"}: code

```
a { color: #FFFFFF }
```
