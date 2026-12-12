## tokenizes: tokens

```
length 1877932, sha256 69332b751e9079cf
hash[0,2|1,2]# hash[2,4|3,4]# hash[4,6|5,6]# hash[6,8|7,8]# hash[8,10|9,10]# hash[10,12|11,12]# hash[12,14|13,14]# hash[14,16|15,16]# hash[16,18|17,18]# hash[18,20|19,20]# hash[20,22|21,22]# hash[22,2
…
119998|119997,119998]# hash[119998,120000|119999,120000]# left-curly-bracket[120000,120001] ident[120001,120006] colon[120006,120007] ident[120007,120010] right-curly-bracket[120010,120011] end=120011
```

## parses: tree

```
length 4146899, sha256 1eb82af1b1eda0f9
Stylesheet[0,120011]
  rules: QualifiedRule[0,120011] block[120000,120011]
    prelude[0]: Hash[0,2] value="a" id name[1,2]
    prelude[1]: Hash[2,4] value="a" id name[3,4]
    prelude[2]: Hash[4,6] v
…
]: Hash[119998,120000] value="a" id name[119999,120000]
    declarations: Declaration[120001,120010] name="color" name[120001,120006] value[120007,120010]
      value: Ident[120007,120010] value="red"
```

## prints {"mode":"beautify"}: code

```
length 120018, sha256 c39fbf248cc6f953
#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a
…
#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a {
  color: red;
}
```

## prints {"mode":"minify"}: code

```
length 120011, sha256 9bff700b2a0218f5
#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a
…
a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a{color:red}
```

## prints {"mode":"copy"}: code

```
length 120011, sha256 9bff700b2a0218f5
#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a
…
a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a#a{color:red}
```
