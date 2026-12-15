## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,9] whitespace[9,10] ident[10,11] right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: QualifiedRule[0,12] block[1,12]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="b" name[2,3] value[4,11]
      value[0]: Ident[4,9] value="1"
      value[1]: Whitespace[9,10] value="\t"
      value[2]: Ident[10,11] value="c"
```

## prints {"mode":"beautify"}: code

```
"a {\n  b: \\31\r\n c;\n}\n"
```

## prints {"mode":"minify"}: code

```
a{b:\31  c}
```

## prints {"mode":"copy"}: code

```
"a{b:\\31\r\n\tc}"
```
