## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,23] colon[23,24] whitespace[24,25] dimension[25,31|25,30|30,31]number semicolon[31,32] whitespace[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[2,34]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,31] name="transition-duration" name[4,23] value[25,31]
      value: Dimension[25,31] name="s" value=0.009 name[30,31] value[25,30]
```

## prints {"mode":"beautify"}: code

```
a {
  transition-duration: 0.009s;
}

```

## prints {"mode":"minify"}: code

```
a{transition-duration:9ms}
```

## prints {"mode":"copy"}: code

```
a { transition-duration: 0.009s; }
```
