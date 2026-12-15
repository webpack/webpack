## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] hash[11,19|12,19]# semicolon[19,20] whitespace[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[2,22]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,19] name="color" name[4,9] value[11,19]
      value: Hash[11,19] value="ffffffa" id name[12,19]
```

## prints {"mode":"beautify"}: code

```
a {
  color: #ffffffa;
}

```

## prints {"mode":"minify"}: code

```
a{color:#ffffffa}
```

## prints {"mode":"copy"}: code

```
a { color: #ffffffa; }
```
