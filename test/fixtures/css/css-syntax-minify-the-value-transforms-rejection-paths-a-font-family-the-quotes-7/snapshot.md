## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,6] colon[6,7] dimension[7,11|7,9|9,11]integer whitespace[11,12] string[12,21|13,20] whitespace[21,22] ident[22,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[1,27]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,26] name="font" name[2,6] value[7,26]
      value[0]: Dimension[7,11] name="px" value=12 integer name[9,11] value[7,9]
      value[1]: Whitespace[11,12] value=" "
      value[2]: String[12,21] value="Foo Bar" value[13,20]
      value[3]: Whitespace[21,22] value=" "
      value[4]: Ident[22,26] value="bold"
```

## prints {"mode":"beautify"}: code

```
a {
  font: 12px "Foo Bar" bold;
}

```

## prints {"mode":"minify"}: code

```
a{font:12px"Foo Bar"bold}
```

## prints {"mode":"copy"}: code

```
a{font:12px "Foo Bar" bold}
```
