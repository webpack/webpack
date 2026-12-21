## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] hash[6,10|7,10]# whitespace[10,11] error[16,16]:eof-in-string string[11,16|12,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[1,16]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,16] name="--x" name[2,5] value[6,16]
      value[0]: Hash[6,10] value="f00" id name[7,10]
      value[1]: Whitespace[10,11] value=" "
      value[2]: String[11,16] value="open" value[12,16]
```

## parses: errors

```
error[16,16]:eof-in-string
```

## prints {"mode":"beautify"}: code

```
a {
  --x: #f00 "open";
}

```

## prints {"mode":"minify"}: code

```
a{--x:#f00 "open
```

## prints {"mode":"copy"}: code

```
a{--x:#f00 "open
```

## prints {"mode":"minify","visit":{"types":["Hash"],"exit":false,"at":[{"type":"Hash","do":"replace","with":"blue"}]}}: code

```
a{--x:blue "open
```

## prints {"mode":"minify","visit":{"types":["Hash"],"exit":false,"at":[{"type":"Hash","do":"replace","with":"blue"}]}}: visits

```
Hash[6,10] !replace
```
