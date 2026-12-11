## tokenizes: tokens

```
left-square-bracket[0,1] delim[1,2] whitespace[2,3] ident[3,4] right-square-bracket[4,5] left-curly-bracket[5,6] ident[6,7] colon[7,8] ident[8,9] right-curly-bracket[9,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
  rules: QualifiedRule[0,10] block[5,10]
    prelude: SimpleBlock[0,5] value="["
      value[0]: Delim[1,2] value="|"
      value[1]: Whitespace[2,3] value=" "
      value[2]: Ident[3,4] value="a"
    declarations: Declaration[6,9] name="c" name[6,7] value[8,9]
      value: Ident[8,9] value="d"
```

## prints {"mode":"beautify"}: code

```
[| a] {
  c: d;
}
```

## prints {"mode":"minify"}: code

```
[| a]{c:d}
```

## prints {"mode":"copy"}: code

```
[| a]{c:d}
```
