## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-curly-bracket[10,11] whitespace[11,12] ident[12,18] colon[18,19] whitespace[19,20] string[20,41|21,40] semicolon[41,42] whitespace[42,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: AtRule[0,44] name="property" name[1,9] block[10,44]
    prelude: Whitespace[9,10] value=" "
    declarations: Declaration[12,41] name="syntax" name[12,18] value[20,41]
      value: String[20,41] value="<length> | <color>#" value[21,40]
```

## prints {"mode":"beautify"}: code

```
@property {
  syntax: "<length> | <color>#";
}

```

## prints {"mode":"minify"}: code

```
@property{syntax:"<length> | <color>#"}
```

## prints {"mode":"copy"}: code

```
@property { syntax: "<length> | <color>#"; }
```
