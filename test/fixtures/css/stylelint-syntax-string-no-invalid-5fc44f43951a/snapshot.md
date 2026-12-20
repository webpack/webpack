## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-curly-bracket[10,11] whitespace[11,12] ident[12,18] colon[18,19] whitespace[19,20] string[20,44|21,43] semicolon[44,45] whitespace[45,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules: AtRule[0,47] name="property" name[1,9] block[10,47]
    prelude: Whitespace[9,10] value=" "
    declarations: Declaration[12,44] name="syntax" name[12,18] value[20,44]
      value: String[20,44] value="small | medium | large" value[21,43]
```

## prints {"mode":"beautify"}: code

```
@property {
  syntax: "small | medium | large";
}

```

## prints {"mode":"minify"}: code

```
@property{syntax:"small | medium | large"}
```

## prints {"mode":"copy"}: code

```
@property { syntax: "small | medium | large"; }
```
