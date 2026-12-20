## tokenizes: tokens

```
colon[0,1] function[1,11|1,10] dimension[11,13|11,12|12,13]integer number[13,15]integer right-parenthesis[15,16] left-curly-bracket[16,17] ident[17,18] colon[18,19] ident[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[16,21]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,16] name="nth-child" name[1,10]
      value[0]: Dimension[11,13] name="n" value=2 integer name[12,13] value[11,12]
      value[1]: Number[13,15] value=1 integer value[13,15]
    declarations: Declaration[17,20] name="a" name[17,18] value[19,20]
      value: Ident[19,20] value="b"
```

## prints {"mode":"beautify"}: code

```
:nth-child(2n + 1) {
  a: b;
}

```

## prints {"mode":"minify"}: code

```
:nth-child(odd){a:b}
```

## prints {"mode":"minify","transforms":{"shortenSelectors":false}}: code

```
:nth-child(2n+1){a:b}
```

## prints {"mode":"copy"}: code

```
:nth-child(2n+1){a:b}
```
