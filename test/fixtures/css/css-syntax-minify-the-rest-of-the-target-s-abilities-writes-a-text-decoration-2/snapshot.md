## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,17] colon[17,18] ident[18,27] whitespace[27,28] ident[28,33] whitespace[33,34] function[34,38|34,37] number[38,39]integer comma[39,40] number[40,41]integer comma[41,42] number[42,43]integer right-parenthesis[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: QualifiedRule[0,45] block[1,45]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,44] name="text-decoration" name[2,17] value[18,44]
      value[0]: Ident[18,27] value="underline"
      value[1]: Whitespace[27,28] value=" "
      value[2]: Ident[28,33] value="solid"
      value[3]: Whitespace[33,34] value=" "
      value[4]: Function[34,44] name="rgb" name[34,37]
        value[0]: Number[38,39] value=1 integer value[38,39]
        value[1]: Comma[39,40] value=","
        value[2]: Number[40,41] value=2 integer value[40,41]
        value[3]: Comma[41,42] value=","
        value[4]: Number[42,43] value=3 integer value[42,43]
```

## prints {"mode":"beautify"}: code

```
a {
  text-decoration: underline solid rgb(1, 2, 3);
}

```

## prints {"mode":"minify"}: code

```
a{text-decoration:underline#010203}
```

## prints {"mode":"minify","environment":{"browsers":["safari 15"]}}: code

```
a{text-decoration:underline;text-decoration-style:solid;text-decoration-color:#010203}
```

## prints {"mode":"copy"}: code

```
a{text-decoration:underline solid rgb(1,2,3)}
```
