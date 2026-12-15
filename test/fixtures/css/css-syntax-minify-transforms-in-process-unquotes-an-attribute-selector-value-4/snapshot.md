## tokenizes: tokens

```
ident[0,1] left-square-bracket[1,2] ident[2,6] delim[6,7] string[7,10|8,9] whitespace[10,11] ident[11,12] right-square-bracket[12,13] left-curly-bracket[13,14] ident[14,15] colon[15,16] ident[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[13,18]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: SimpleBlock[1,13] value="["
      value[0]: Ident[2,6] value="href"
      value[1]: Delim[6,7] value="="
      value[2]: String[7,10] value="x" value[8,9]
      value[3]: Whitespace[10,11] value=" "
      value[4]: Ident[11,12] value="i"
    declarations: Declaration[14,17] name="b" name[14,15] value[16,17]
      value: Ident[16,17] value="c"
```

## prints {"mode":"beautify"}: code

```
a[href="x" i] {
  b: c;
}

```

## prints {"mode":"minify"}: code

```
a[href=x i]{b:c}
```

## prints {"mode":"copy"}: code

```
a[href="x" i]{b:c}
```
