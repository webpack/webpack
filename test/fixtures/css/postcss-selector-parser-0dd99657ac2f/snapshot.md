## tokenizes: tokens

```
length 3437927, sha256 a91e23961c34495c
hash[0,2|1,2]# whitespace[2,3] hash[3,5|4,5]# whitespace[5,6] hash[6,8|7,8]# whitespace[8,9] hash[9,11|10,11]# whitespace[11,12] hash[12,14|13,14]# whitespace[14,15] hash[15,17|16,17]# whitespace[17,1
…
h[179997,179999|179998,179999]# whitespace[179999,180000] left-curly-bracket[180000,180001] ident[180001,180006] colon[180006,180007] ident[180007,180010] right-curly-bracket[180010,180011] end=180011
```

## parses: tree

```
length 7526894, sha256 527fbc806b1e839e
Stylesheet[0,180011]
  rules: QualifiedRule[0,180011] block[180000,180011]
    prelude[0]: Hash[0,2] value="a" id name[1,2]
    prelude[1]: Whitespace[2,3] value=" "
    prelude[2]: Hash[3,5] value="a
…
   prelude[119999]: Whitespace[179999,180000] value=" "
    declarations: Declaration[180001,180010] name="color" name[180001,180006] value[180007,180010]
      value: Ident[180007,180010] value="red"
```

## prints {"mode":"beautify"}: code

```
length 180017, sha256 c5a9fe14f99d3aae
#a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a
…
#a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a {
  color: red;
}
```

## prints {"mode":"minify"}: code

```
length 180010, sha256 262cfe0856d1305c
#a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a
…
 #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a{color:red}
```

## prints {"mode":"copy"}: code

```
length 180011, sha256 d4c0aadba1c9ea07
#a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a
…
#a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a #a {color:red}
```
