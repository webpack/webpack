## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] left-curly-bracket[14,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: AtRule[0,16] name="-MS-VIEWPORT" name[1,13] block[14,16]
    prelude: Whitespace[13,14] value=" "
```

## prints {"mode":"beautify"}: code

```
@-ms-viewport {
}

```

## prints {"mode":"minify"}: code

```
@-ms-viewport{}
```

## prints {"mode":"copy"}: code

```
@-MS-VIEWPORT {}
```
