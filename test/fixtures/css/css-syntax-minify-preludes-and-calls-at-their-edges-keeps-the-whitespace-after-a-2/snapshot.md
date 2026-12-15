## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,2] delim[2,3] string[3,6|4,5] whitespace[6,7] ident[7,8] right-square-bracket[8,9] left-curly-bracket[9,10] ident[10,11] colon[11,12] ident[12,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[9,14]
    prelude: SimpleBlock[0,9] value="["
      value[0]: Ident[1,2] value="a"
      value[1]: Delim[2,3] value="="
      value[2]: String[3,6] value="b" value[4,5]
      value[3]: Whitespace[6,7] value=" "
      value[4]: Ident[7,8] value="i"
    declarations: Declaration[10,13] name="c" name[10,11] value[12,13]
      value: Ident[12,13] value="d"
```

## prints {"mode":"beautify"}: code

```
[a="b" i] {
  c: d;
}

```

## prints {"mode":"minify"}: code

```
[a=b i]{c:d}
```

## prints {"mode":"copy"}: code

```
[a="b" i]{c:d}
```
