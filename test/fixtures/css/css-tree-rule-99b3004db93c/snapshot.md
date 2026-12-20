## tokenizes: tokens

```
ident[0,1] whitespace[1,3] left-curly-bracket[3,4] whitespace[4,6] ident[6,7] whitespace[7,9] colon[9,10] whitespace[10,12] ident[12,13] whitespace[13,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[3,16]
    prelude[0]: Ident[0,1] value="s"
    prelude[1]: Whitespace[1,3] value="  "
    declarations: Declaration[6,15] name="p" name[6,7] value[12,13]
      value: Ident[12,13] value="v"
```

## prints {"mode":"beautify"}: code

```
s {
  p: v;
}

```

## prints {"mode":"minify"}: code

```
s{p:v}
```

## prints {"mode":"copy"}: code

```
s  {  p  :  v  }
```
