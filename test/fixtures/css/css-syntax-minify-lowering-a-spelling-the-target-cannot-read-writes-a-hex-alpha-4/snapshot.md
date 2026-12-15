## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] hash[8,17|9,17]# right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[1,18]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,17] name="color" name[2,7] value[8,17]
      value: Hash[8,17] value="aabbccff" id name[9,17]
```

## prints {"mode":"beautify"}: code

```
a {
  color: #aabbccff;
}

```

## prints {"mode":"minify"}: code

```
a{color:#abc}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 50"]},"transforms":{"shortenColors":false}}: code

```
a{color:#aabbccff}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 50"]}}: code

```
a{color:#abc}
```

## prints {"mode":"copy"}: code

```
a{color:#aabbccff}
```
