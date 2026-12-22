## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] hash[4,8|5,8]# right-curly-bracket[8,9] ident[9,10] left-curly-bracket[10,11] ident[11,14] colon[14,15] function[15,17|15,16] ident[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules[0]: QualifiedRule[0,9] block[1,9]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,8] name="x" name[2,3] value[4,8]
      value: Hash[4,8] value="f00" id name[5,8]
  rules[1]: QualifiedRule[9,18] block[10,18]
    prelude: Ident[9,10] value="b"
    declarations: Declaration[11,18] name="--y" name[11,14] value[15,18]
      value: Function[15,18] name="f" name[15,16]
        value: Ident[17,18] value="a"
```

## prints {"mode":"beautify"}: code

```
a {
  x: #f00;
}
b {
  --y: f(a);
}

```

## prints {"mode":"minify"}: code

```
a{x:red}b{--y:f(a
```

## prints {"mode":"copy"}: code

```
a{x:#f00}b{--y:f(a
```

## prints {"mode":"minify","visit":{"types":["Hash"],"exit":false,"at":[{"type":"Hash","do":"replace","with":"blue"}]}}: code

```
a{x:blue}b{--y:f(a
```

## prints {"mode":"minify","visit":{"types":["Hash"],"exit":false,"at":[{"type":"Hash","do":"replace","with":"blue"}]}}: visits

```
Hash[4,8] !replace
```
