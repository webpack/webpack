## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] delim[8,9] ident[9,10] right-parenthesis[10,11] left-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: AtRule[0,12] name="scope" name[1,6] block[11,12]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,11] value="("
      value[0]: Delim[8,9] value="."
      value[1]: Ident[9,10] value="x"
```

## prints {"mode":"beautify"}: code

```
@scope (.x) {
}

```

## prints {"mode":"minify"}: code

```
@scope(.x){}
```

## prints {"mergeDistantRules":true,"mode":"minify"}: code

```
@scope(.x){}
```

## prints {"mode":"copy"}: code

```
@scope (.x){
```
