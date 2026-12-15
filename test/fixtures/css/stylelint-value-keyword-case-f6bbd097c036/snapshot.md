## tokenizes: tokens

```
ident[0,1] colon[1,2] colon[2,3] ident[3,8] whitespace[8,9] left-curly-bracket[9,10] whitespace[10,11] ident[11,18] colon[18,19] whitespace[19,20] ident[20,25] semicolon[25,26] whitespace[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[9,28]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Ident[3,8] value="other"
    prelude[4]: Whitespace[8,9] value=" "
    declarations: Declaration[11,25] name="display" name[11,18] value[20,25]
      value: Ident[20,25] value="Block"
```

## prints {"mode":"beautify"}: code

```
a::other {
  display: block;
}

```

## prints {"mode":"minify"}: code

```
a::other{display:block}
```

## prints {"mode":"copy"}: code

```
a::other { display: Block; }
```
