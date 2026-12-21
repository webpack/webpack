## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] hash[4,8|5,8]# semicolon[8,9] ident[9,12] colon[12,13] function[13,15|13,14] hash[15,19|16,19]# end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[1,19]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,8] name="x" name[2,3] value[4,8]
      value: Hash[4,8] value="f00" id name[5,8]
    declarations[1]: Declaration[9,19] name="--y" name[9,12] value[13,19]
      value: Function[13,19] name="f" name[13,14]
        value: Hash[15,19] value="f00" id name[16,19]
```

## prints {"mode":"beautify"}: code

```
a {
  x: #f00;
  --y: f(#f00);
}

```

## prints {"mode":"minify"}: code

```
a{x:red;--y:f(#f00
```

## prints {"mode":"copy"}: code

```
a{x:#f00;--y:f(#f00
```

## prints {"mode":"minify","visit":{"types":["Hash"],"exit":false,"at":[{"type":"Hash","do":"replace","with":"blue"}]}}: code

```
a{x:blue;--y:f(blue
```

## prints {"mode":"minify","visit":{"types":["Hash"],"exit":false,"at":[{"type":"Hash","do":"replace","with":"blue"}]}}: visits

```
Hash[4,8] !replace
Hash[15,19] !replace
```
