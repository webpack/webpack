## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-curly-bracket[10,11] whitespace[11,12] ident[12,18] colon[18,19] whitespace[19,20] string[20,31|21,30] semicolon[31,32] whitespace[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: AtRule[0,34] name="property" name[1,9] block[10,34]
    prelude: Whitespace[9,10] value=" "
    declarations: Declaration[12,31] name="syntax" name[12,18] value[20,31]
      value: String[20,31] value="<length>*" value[21,30]
```

## prints {"mode":"beautify"}: code

```
@property {
  syntax: "<length>*";
}

```

## prints {"mode":"minify"}: code

```
@property{syntax:"<length>*"}
```

## prints {"mode":"copy"}: code

```
@property { syntax: "<length>*"; }
```
