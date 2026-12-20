## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] whitespace[2,3] ident[3,11] colon[11,12] whitespace[12,13] left-curly-bracket[13,14] ident[14,15] colon[15,16] number[16,17]integer right-curly-bracket[17,18] whitespace[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[1,20]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[3,19] name="--custom" name[3,11] value[13,18]
      value: SimpleBlock[13,18] value="{"
        value[0]: Ident[14,15] value="a"
        value[1]: Colon[15,16] value=":"
        value[2]: Number[16,17] value=1 integer value[16,17]
```

## prints {"mode":"beautify"}: code

```
a {
  --custom: {
    a: 1;
  };
}

```

## prints {"mode":"minify"}: code

```
a{--custom:{a:1}}
```

## prints {"mode":"copy"}: code

```
a{ --custom: {a:1} }
```
