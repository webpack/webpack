## tokenizes: tokens

```
hash[0,14|1,14]# left-curly-bracket[14,15] ident[15,20] colon[20,21] ident[21,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[14,25]
    prelude: Hash[0,14] value=".fake-class" id name[1,14]
    declarations: Declaration[15,24] name="color" name[15,20] value[21,24]
      value: Ident[21,24] value="red"
```

## prints {"mode":"beautify"}: code

```
#\.fake\-class {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
#\.fake\-class{color:red}
```

## prints {"mode":"copy"}: code

```
#\.fake\-class{color:red}
```
