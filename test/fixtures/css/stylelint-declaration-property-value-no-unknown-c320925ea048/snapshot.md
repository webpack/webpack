## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] function[12,17|12,16] number[17,18]integer right-parenthesis[18,19] semicolon[19,20] whitespace[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[2,22]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,19] name="height" name[4,10] value[12,19]
      value: Function[12,19] name="calc" name[12,16]
        value: Number[17,18] value=2 integer value[17,18]
```

## prints {"mode":"beautify"}: code

```
a {
  height: calc(2);
}

```

## prints {"mode":"minify"}: code

```
a{height:2}
```

## prints {"mode":"copy"}: code

```
a { height: calc(2); }
```
