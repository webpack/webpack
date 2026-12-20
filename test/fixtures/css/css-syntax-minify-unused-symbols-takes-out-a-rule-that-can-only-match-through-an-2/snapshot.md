## tokenizes: tokens

```
hash[0,5|1,5]# left-curly-bracket[5,6] ident[6,11] colon[11,12] ident[12,15] right-curly-bracket[15,16] delim[16,17] ident[17,21] left-curly-bracket[21,22] ident[22,27] colon[27,28] ident[28,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules[0]: QualifiedRule[0,16] block[5,16]
    prelude: Hash[0,5] value="gone" id name[1,5]
    declarations: Declaration[6,15] name="color" name[6,11] value[12,15]
      value: Ident[12,15] value="red"
  rules[1]: QualifiedRule[16,33] block[21,33]
    prelude[0]: Delim[16,17] value="."
    prelude[1]: Ident[17,21] value="kept"
    declarations: Declaration[22,32] name="color" name[22,27] value[28,32]
      value: Ident[28,32] value="blue"
```

## prints {"mode":"beautify"}: code

```
#gone {
  color: red;
}
.kept {
  color: blue;
}

```

## prints {"mode":"minify"}: code

```
#gone{color:red}.kept{color:blue}
```

## prints {"mode":"minify","unusedSymbols":["gone"]}: code

```
.kept{color:blue}
```

## prints {"mode":"copy"}: code

```
#gone{color:red}.kept{color:blue}
```
