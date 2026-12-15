## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] hash[6,13|7,13]# right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[1,14]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,13] name="--x" name[2,5] value[6,13]
      value: Hash[6,13] value="ffffff" id name[7,13]
```

## prints {"mode":"beautify"}: code

```
a {
  --x: #ffffff;
}

```

## prints {"mode":"minify"}: code

```
a{--x:#ffffff}
```

## prints {"mode":"minify","rewriteCustomProperties":true}: code

```
a{--x:#fff}
```

## prints {"mode":"copy"}: code

```
a{--x:#ffffff}
```
