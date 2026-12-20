## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-curly-bracket[10,11] whitespace[11,12] ident[12,18] colon[18,19] whitespace[19,20] string[20,37|21,36] semicolon[37,38] whitespace[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: AtRule[0,40] name="property" name[1,9] block[10,40]
    prelude: Whitespace[9,10] value=" "
    declarations: Declaration[12,37] name="syntax" name[12,18] value[20,37]
      value: String[20,37] value="<length> | auto" value[21,36]
```

## prints {"mode":"beautify"}: code

```
@property {
  syntax: "<length> | auto";
}

```

## prints {"mode":"minify"}: code

```
@property{syntax:"<length> | auto"}
```

## prints {"mode":"copy"}: code

```
@property { syntax: "<length> | auto"; }
```
