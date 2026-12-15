## tokenizes: tokens

```
hash[0,4|1,4]# comma[4,5] whitespace[5,7] hash[7,11|8,11]# comma[11,12] whitespace[12,14] hash[14,20|15,20]# left-curly-bracket[20,21] ident[21,26] colon[26,27] ident[27,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
length 500, sha256 3614c8816d447ad0
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[20,31]
    prelude[0]: Hash[0,4] value="one" id name[1,4]
    prelude[1]: Comma[4,5] value=","
    prelude[2]: Whitespace[5,7] value="\r\n"
    prel
…
Whitespace[12,14] value="\r\n"
    prelude[6]: Hash[14,20] value="three" id name[15,20]
    declarations: Declaration[21,30] name="color" name[21,26] value[27,30]
      value: Ident[27,30] value="red"
```

## prints {"mode":"beautify"}: code

```
#one,
#two,
#three {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
#one,#three,#two{color:red}
```

## prints {"mode":"copy"}: code

```
"#one,\r\n#two,\r\n#three{color:red}"
```
