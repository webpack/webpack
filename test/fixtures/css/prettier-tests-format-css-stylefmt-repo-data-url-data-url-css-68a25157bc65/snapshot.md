## tokenizes: tokens

```
ident[0,3] whitespace[3,4] left-curly-bracket[4,5] whitespace[5,8] ident[8,24] colon[24,25] whitespace[25,26] url[26,63|30,62] semicolon[63,64] whitespace[64,65] right-curly-bracket[65,66] whitespace[66,67] end=67
```

## parses: tree

```
Stylesheet[0,67]
  rules: QualifiedRule[0,66] block[4,66]
    prelude[0]: Ident[0,3] value="div"
    prelude[1]: Whitespace[3,4] value=" "
    declarations: Declaration[8,63] name="background-image" name[8,24] value[26,63]
      value: Url[26,63] value="data:image/png;base64,iVBORw0KGg" value[30,62]
```

## prints {"mode":"beautify"}: code

```
div {
  background-image: url(data:image/png;base64,iVBORw0KGg);
}
```

## prints {"mode":"minify"}: code

```
div{background-image:url(data:image/png;base64,iVBORw0KGg)}
```

## prints {"mode":"copy"}: code

```
div {
  background-image: url(data:image/png;base64,iVBORw0KGg);
}

```
