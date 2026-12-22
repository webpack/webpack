## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] hash[8,15|9,15]# right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[1,16]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,15] name="color" name[2,7] value[8,15]
      value: Hash[8,15] value="ff0000" id name[9,15]
```

## prints {"mode":"beautify"}: code

```
a {
  color: #ff0000;
}

```

## prints {"mode":"minify"}: code

```
a{color:red}
```

## prints {"mode":"copy"}: code

```
a{color:#ff0000}
```

## prints {"mode":"minify","visit":{"types":["Declaration"],"exit":false,"at":[{"type":"Declaration","do":"setName","args":["--c"]}]}}: code

```
a{--c:#ff0000}
```

## prints {"mode":"minify","visit":{"types":["Declaration"],"exit":false,"at":[{"type":"Declaration","do":"setName","args":["--c"]}]}}: visits

```
Declaration[2,15] !setName
```
