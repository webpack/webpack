## tokenizes: tokens

```
hash[0,16|1,16]# left-curly-bracket[16,17] ident[17,22] colon[22,23] ident[23,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[16,27]
    prelude: Hash[0,16] value="[attr=value]" id name[1,16]
    declarations: Declaration[17,26] name="color" name[17,22] value[23,26]
      value: Ident[23,26] value="red"
```

## prints {"mode":"beautify"}: code

```
#\[attr\=value\] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
#\[attr\=value\]{color:red}
```

## prints {"mode":"copy"}: code

```
#\[attr\=value\]{color:red}
```
