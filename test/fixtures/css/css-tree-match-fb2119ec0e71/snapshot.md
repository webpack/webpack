## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] number[4,7]integer whitespace[7,8] hash[8,15|9,15]# right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[1,16]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,15] name="p" name[2,3] value[4,15]
      value[0]: Number[4,7] value=123 integer value[4,7]
      value[1]: Whitespace[7,8] value=" "
      value[2]: Hash[8,15] value="abc123" id name[9,15]
```

## prints {"mode":"beautify"}: code

```
a {
  p: 123 #abc123;
}

```

## prints {"mode":"minify"}: code

```
a{p:123#abc123}
```

## prints {"mode":"copy"}: code

```
a{p:123 #abc123}
```
