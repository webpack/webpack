## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] right-curly-bracket[11,12] comment[12,17|14,15|12,14]/* ident[17,18] left-curly-bracket[18,19] ident[19,24] colon[24,25] hash[25,29|26,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules[0]: QualifiedRule[0,12] block[1,12]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="red"
  rules[1]: QualifiedRule[17,30] block[18,30]
    prelude: Ident[17,18] value="b"
    declarations: Declaration[19,29] name="color" name[19,24] value[25,29]
      value: Hash[25,29] value="00f" name[26,29]
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
} /*x*/
b {
  color: #00f;
}

```

## prints {"mode":"minify"}: code

```
a{color:red}b{color:#00f}
```

## prints {"mode":"copy"}: code

```
a{color:red}/*x*/b{color:#00f}
```
