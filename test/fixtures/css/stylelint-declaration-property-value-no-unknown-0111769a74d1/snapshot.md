## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-curly-bracket[10,11] whitespace[11,12] ident[12,18] colon[18,19] whitespace[19,20] string[20,29|21,28] semicolon[29,30] whitespace[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: AtRule[0,32] name="property" name[1,9] block[10,32]
    prelude: Whitespace[9,10] value=" "
    declarations: Declaration[12,29] name="syntax" name[12,18] value[20,29]
      value: String[20,29] value="<color>" value[21,28]
```

## prints {"mode":"beautify"}: code

```
@property {
  syntax: "<color>";
}

```

## prints {"mode":"minify"}: code

```
@property{syntax:"<color>"}
```

## prints {"mode":"copy"}: code

```
@property { syntax: "<color>"; }
```
