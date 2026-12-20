## tokenizes: tokens

```
delim[0,1] colon[1,2] colon[2,3] ident[3,38] left-curly-bracket[38,39] ident[39,44] colon[44,45] ident[45,48] right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules: QualifiedRule[0,49] block[38,49]
    prelude[0]: Delim[0,1] value="*"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Ident[3,38] value="--webkit-media-controls-play-button"
    declarations: Declaration[39,48] name="color" name[39,44] value[45,48]
      value: Ident[45,48] value="red"
```

## prints {"mode":"beautify"}: code

```
*::--webkit-media-controls-play-button {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
::--webkit-media-controls-play-button{color:red}
```

## prints {"mode":"copy"}: code

```
*::--webkit-media-controls-play-button{color:red}
```
