## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,18] colon[18,19] hash[19,26|20,26] semicolon[26,27] ident[27,43] colon[43,44] hash[44,53|45,53] right-curly-bracket[53,54] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules: QualifiedRule[0,54] block[1,54]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,26] name="background-color" name[2,18] value[19,26]
      value: Hash[19,26] value="73859f" name[20,26]
    declarations[1]: Declaration[27,53] name="background-color" name[27,43] value[44,53]
      value: Hash[44,53] value="73859f80" name[45,53]
```

## prints {"mode":"beautify"}: code

```
a {
  background-color: #73859f;
  background-color: #73859f80;
}

```

## prints {"mode":"minify"}: code

```
a{background-color:#73859f;background-color:#73859f80}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 140","firefox 140","safari 26.2"]}}: code

```
a{background-color:#73859f80}
```

## prints {"mode":"copy"}: code

```
a{background-color:#73859f;background-color:#73859f80}
```
