## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] function[15,21|15,20] number[21,22]integer right-parenthesis[22,23] semicolon[23,24] whitespace[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[2,26]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value="\n"
    declarations: Declaration[4,23] name="transform" name[4,13] value[15,23]
      value: Function[15,23] name="scale" name[15,20]
        value: Number[21,22] value=1 integer value[21,22]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: scale(1);
}

```

## prints {"mode":"minify"}: code

```
a{transform:scale(1)}
```

## prints {"mode":"copy"}: code

```
a
{ transform: scale(1); }
```
