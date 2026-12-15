## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,8] colon[8,9] whitespace[9,10] dimension[10,13|10,11|11,13]integer whitespace[13,14] string[14,20|15,19] semicolon[20,21] whitespace[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[2,23]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,20] name="font" name[4,8] value[10,20]
      value[0]: Dimension[10,13] name="em" value=1 integer name[11,13] value[10,11]
      value[1]: Whitespace[13,14] value=" "
      value[2]: String[14,20] value="ruby" value[15,19]
```

## prints {"mode":"beautify"}: code

```
a {
  font: 1em "ruby";
}

```

## prints {"mode":"minify"}: code

```
a{font:1em ruby}
```

## prints {"mode":"copy"}: code

```
a { font: 1em "ruby"; }
```
