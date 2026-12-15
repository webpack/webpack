## tokenizes: tokens

```
delim[0,1] whitespace[1,2] hash[2,5|3,5]# whitespace[5,6] left-curly-bracket[6,7] right-curly-bracket[7,8] end=8
```

## parses: tree

```
Stylesheet[0,8]
  rules: QualifiedRule[0,8] block[6,8]
    prelude[0]: Delim[0,1] value="*"
    prelude[1]: Whitespace[1,2] value=" "
    prelude[2]: Hash[2,5] value="id" id name[3,5]
    prelude[3]: Whitespace[5,6] value=" "
```

## prints {"mode":"beautify"}: code

```
* #id {
}

```

## prints {"mode":"copy"}: code

```
* #id {}
```
