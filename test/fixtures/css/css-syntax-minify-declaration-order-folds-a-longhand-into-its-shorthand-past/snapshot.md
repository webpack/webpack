## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] number[9,10]integer semicolon[10,11] ident[11,18] colon[18,19] number[19,20]integer semicolon[20,21] ident[21,31] colon[31,32] ident[32,36] semicolon[36,37] ident[37,48] colon[48,49] dimension[49,54|49,52|52,54]integer right-curly-bracket[54,55] end=55
```

## parses: tree

```
Stylesheet[0,55]
  rules: QualifiedRule[0,55] block[1,55]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,10] name="margin" name[2,8] value[9,10]
      value: Number[9,10] value=0 integer value[9,10]
    declarations[1]: Declaration[11,20] name="padding" name[11,18] value[19,20]
      value: Number[19,20] value=0 integer value[19,20]
    declarations[2]: Declaration[21,36] name="list-style" name[21,31] value[32,36]
      value: Ident[32,36] value="none"
    declarations[3]: Declaration[37,54] name="margin-left" name[37,48] value[49,54]
      value: Dimension[49,54] name="px" value=-15 integer name[52,54] value[49,52]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: 0;
  padding: 0;
  list-style: none;
  margin-left: -15px;
}

```

## prints {"mode":"minify"}: code

```
a{margin:0 0 0-15px;padding:0;list-style:none}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{margin:0 0 0-15px;padding:0;list-style:none}
```

## prints {"mode":"copy"}: code

```
a{margin:0;padding:0;list-style:none;margin-left:-15px}
```
