## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] ident[5,10] whitespace[10,11] colon[11,12] whitespace[12,13] hash[13,20|14,20]# whitespace[20,21] semicolon[21,22] whitespace[22,23] right-curly-bracket[23,24] whitespace[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,24] block[2,24]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[5,21] name="color" name[5,10] value[13,20]
      value: Hash[13,20] value="ff0000" id name[14,20]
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

## prints {"mode":"minify","source":"in.txt"}: code

```
a{color:red}
```

## prints {"mode":"copy"}: code

```
a {
	color : #ff0000 ;
}

```
