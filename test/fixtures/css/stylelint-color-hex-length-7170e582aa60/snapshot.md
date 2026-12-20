## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] url[16,41|20,40] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: QualifiedRule[0,42] block[2,42]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,41] name="background" name[4,14] value[16,41]
      value: Url[16,41] value="somefile.swvg#abcdef" value[20,40]
```

## prints {"mode":"beautify"}: code

```
a {
  background: url(somefile.swvg#abcdef);
}

```

## prints {"mode":"minify"}: code

```
a{background:url(somefile.swvg#abcdef)}
```

## prints {"mode":"copy"}: code

```
a { background: url(somefile.swvg#abcdef)}
```
