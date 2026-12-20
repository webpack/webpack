## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] hash[4,13|5,13]# right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[1,14]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,13] name="x" name[2,3] value[4,13]
      value: Hash[4,13] value="ffffffff" id name[5,13]
```

## prints {"mode":"beautify"}: code

```
a {
  x: #ffffffff;
}

```

## prints {"mode":"minify"}: code

```
a{x:#fff}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 50"]}}: code

```
a{x:#fff}
```

## prints {"mode":"copy"}: code

```
a{x:#ffffffff}
```
