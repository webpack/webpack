## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-curly-bracket[10,11] whitespace[11,12] ident[12,18] colon[18,19] whitespace[19,20] string[20,27|21,26] whitespace[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: AtRule[0,29] name="property" name[1,9] block[10,29]
    prelude: Whitespace[9,10] value=" "
    declarations: Declaration[12,28] name="syntax" name[12,18] value[20,27]
      value: String[20,27] value="<foo>" value[21,26]
```

## prints {"mode":"beautify"}: code

```
@property {
  syntax: "<foo>";
}

```

## prints {"mode":"minify"}: code

```
@property{syntax:"<foo>"}
```

## prints {"mode":"copy"}: code

```
@property { syntax: "<foo>" }
```
