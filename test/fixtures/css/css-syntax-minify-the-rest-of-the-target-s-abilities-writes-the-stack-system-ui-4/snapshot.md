## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,6] colon[6,7] ident[7,13] whitespace[13,14] ident[14,18] whitespace[18,19] dimension[19,23|19,21|21,23]integer delim[23,24] number[24,27]number whitespace[27,28] ident[28,37] comma[37,38] ident[38,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: QualifiedRule[0,44] block[1,44]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,43] name="font" name[2,6] value[7,43]
      value[0]: Ident[7,13] value="italic"
      value[1]: Whitespace[13,14] value=" "
      value[2]: Ident[14,18] value="bold"
      value[3]: Whitespace[18,19] value=" "
      value[4]: Dimension[19,23] name="px" value=12 integer name[21,23] value[19,21]
      value[5]: Delim[23,24] value="/"
      value[6]: Number[24,27] value=1.2 value[24,27]
      value[7]: Whitespace[27,28] value=" "
      value[8]: Ident[28,37] value="system-ui"
      value[9]: Comma[37,38] value=","
      value[10]: Ident[38,43] value="serif"
```

## prints {"mode":"beautify"}: code

```
a {
  font:
    italic bold 12px/1.2 system-ui,
    serif;
}

```

## prints {"mode":"minify"}: code

```
a{font:italic 700 12px/1.2 system-ui,serif}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 50"]}}: code

```
a{font:italic 700 12px/1.2 system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Noto Sans,Ubuntu,Cantarell,Helvetica Neue,serif}
```

## prints {"mode":"copy"}: code

```
a{font:italic bold 12px/1.2 system-ui,serif}
```
