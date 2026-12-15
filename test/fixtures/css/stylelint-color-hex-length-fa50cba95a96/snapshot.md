## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] hash[11,23|12,23]# semicolon[23,24] whitespace[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[2,26]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,23] name="color" name[4,9] value[11,23]
      value: Hash[11,23] value="fffffffffff" id name[12,23]
```

## prints {"mode":"beautify"}: code

```
a {
  color: #fffffffffff;
}

```

## prints {"mode":"minify"}: code

```
a{color:#fffffffffff}
```

## prints {"mode":"copy"}: code

```
a { color: #fffffffffff; }
```
