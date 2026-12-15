## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-curly-bracket[10,11] whitespace[11,12] ident[12,18] colon[18,19] whitespace[19,20] string[20,23|21,22] semicolon[23,24] whitespace[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: AtRule[0,26] name="property" name[1,9] block[10,26]
    prelude: Whitespace[9,10] value=" "
    declarations: Declaration[12,23] name="syntax" name[12,18] value[20,23]
      value: String[20,23] value="*" value[21,22]
```

## prints {"mode":"beautify"}: code

```
@property {
  syntax: "*";
}

```

## prints {"mode":"minify"}: code

```
@property{syntax:"*"}
```

## prints {"mode":"copy"}: code

```
@property { syntax: "*"; }
```
