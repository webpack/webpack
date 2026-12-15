## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,6] colon[6,7] dimension[7,11|7,9|9,11]integer delim[11,12] dimension[12,17|12,15|15,17]number whitespace[17,18] ident[18,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[1,24]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,23] name="font" name[2,6] value[7,23]
      value[0]: Dimension[7,11] name="px" value=12 integer name[9,11] value[7,9]
      value[1]: Delim[11,12] value="/"
      value[2]: Dimension[12,17] name="em" value=1.5 name[15,17] value[12,15]
      value[3]: Whitespace[17,18] value=" "
      value[4]: Ident[18,23] value="serif"
```

## prints {"mode":"beautify"}: code

```
a {
  font: 12px/1.5em serif;
}

```

## prints {"mode":"minify"}: code

```
a{font:12px/1.5em serif}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{font:12px/1.5em serif}
```

## prints {"mode":"copy"}: code

```
a{font:12px/1.5em serif}
```
