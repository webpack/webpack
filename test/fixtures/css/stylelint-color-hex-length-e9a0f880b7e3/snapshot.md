## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] hash[11,20|12,20]# semicolon[20,21] whitespace[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[2,23]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,20] name="color" name[4,9] value[11,20]
      value: Hash[11,20] value="ffffffaa" id name[12,20]
```

## prints {"mode":"beautify"}: code

```
a {
  color: #ffffffaa;
}

```

## prints {"mode":"minify"}: code

```
a{color:#fffa}
```

## prints {"mode":"copy"}: code

```
a { color: #ffffffaa; }
```
