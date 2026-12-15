## tokenizes: tokens

```
hash[0,6|1,6]# left-curly-bracket[6,7] ident[7,12] colon[12,13] ident[13,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[6,17]
    prelude: Hash[0,6] value="Ax" id name[1,6]
    declarations: Declaration[7,16] name="color" name[7,12] value[13,16]
      value: Ident[13,16] value="red"
```

## prints {"mode":"beautify"}: code

```
#\41 x {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
#Ax{color:red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"rewriteEscapes":false}}: code

```
#\41 x{color:red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"rewriteEscapes":true}}: code

```
#Ax{color:red}
```

## prints {"mode":"copy"}: code

```
#\41 x{color:red}
```
