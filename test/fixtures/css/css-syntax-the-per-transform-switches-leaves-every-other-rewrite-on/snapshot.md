## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] hash[8,15|9,15]# semicolon[15,16] ident[16,22] colon[22,23] dimension[23,26|23,24|24,26]integer whitespace[26,27] dimension[27,30|27,28|28,30]integer right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[1,31]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,15] name="color" name[2,7] value[8,15]
      value: Hash[8,15] value="ffffff" id name[9,15]
    declarations[1]: Declaration[16,30] name="margin" name[16,22] value[23,30]
      value[0]: Dimension[23,26] name="px" value=1 integer name[24,26] value[23,24]
      value[1]: Whitespace[26,27] value=" "
      value[2]: Dimension[27,30] name="px" value=1 integer name[28,30] value[27,28]
```

## prints {"mode":"beautify"}: code

```
a {
  color: #ffffff;
  margin: 1px 1px;
}

```

## prints {"mode":"minify"}: code

```
a{color:#fff;margin:1px}
```

## prints {"mode":"minify","transforms":{"shortenColors":false}}: code

```
a{color:#ffffff;margin:1px}
```

## prints {"mode":"copy"}: code

```
a{color:#ffffff;margin:1px 1px}
```
