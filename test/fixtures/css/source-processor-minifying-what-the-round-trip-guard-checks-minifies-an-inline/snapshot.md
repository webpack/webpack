## tokenizes: tokens

```
whitespace[0,2] ident[2,3] whitespace[3,4] left-curly-bracket[4,5] whitespace[5,6] ident[6,11] whitespace[11,12] colon[12,13] whitespace[13,14] hash[14,21|15,21]# whitespace[21,22] right-curly-bracket[22,23] whitespace[23,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[2,23] block[4,23]
    prelude[0]: Ident[2,3] value="a"
    prelude[1]: Whitespace[3,4] value=" "
    declarations: Declaration[6,22] name="color" name[6,11] value[14,21]
      value: Hash[14,21] value="ff0000" id name[15,21]
```

## prints {"mode":"beautify"}: code

```
a {
  color: #ff0000;
}

```

## prints {"mode":"minify"}: code

```
a{color:red}
```

## prints {"mode":"copy"}: code

```
  a { color : #ff0000 }  
```
