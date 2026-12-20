## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] ident[12,17] whitespace[17,18] function[18,22|18,21] ident[22,27] right-parenthesis[27,28] semicolon[28,29] whitespace[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[2,31]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,28] name="border" name[4,10] value[12,28]
      value[0]: Ident[12,17] value="solid"
      value[1]: Whitespace[17,18] value=" "
      value[2]: Function[18,28] name="var" name[18,21]
        value: Ident[22,27] value="--foo"
```

## prints {"mode":"beautify"}: code

```
a {
  border: solid var(--foo);
}

```

## prints {"mode":"minify"}: code

```
a{border:solid var(--foo)}
```

## prints {"mode":"copy"}: code

```
a { border: solid var(--foo); }
```
