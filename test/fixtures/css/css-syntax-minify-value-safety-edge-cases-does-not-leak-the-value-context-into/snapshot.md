## tokenizes: tokens

```
hash[0,5|1,5]# left-curly-bracket[5,6] ident[6,11] colon[11,12] ident[12,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[5,16]
    prelude: Hash[0,5] value="Face" id name[1,5]
    declarations: Declaration[6,15] name="color" name[6,11] value[12,15]
      value: Ident[12,15] value="red"
```

## prints {"mode":"beautify"}: code

```
#Face {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
#Face{color:red}
```

## prints {"mode":"copy"}: code

```
#Face{color:red}
```
