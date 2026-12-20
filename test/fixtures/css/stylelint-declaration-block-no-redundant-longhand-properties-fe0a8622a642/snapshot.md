## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,25] colon[25,26] whitespace[26,27] function[27,34|27,33] number[34,35]integer comma[35,36] whitespace[36,37] dimension[37,40|37,38|38,40]integer right-parenthesis[40,41] semicolon[41,42] whitespace[42,43] ident[43,61] colon[61,62] whitespace[62,63] ident[63,67] semicolon[67,68] whitespace[68,69] ident[69,88] colon[88,89] whitespace[89,90] string[90,109|91,108] semicolon[109,110] whitespace[110,111] right-curly-bracket[111,112] end=112
```

## parses: tree

```
Stylesheet[0,112]
  rules: QualifiedRule[0,112] block[2,112]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,41] name="grid-template-columns" name[4,25] value[27,41]
      value: Function[27,41] name="repeat" name[27,33]
        value[0]: Number[34,35] value=3 integer value[34,35]
        value[1]: Comma[35,36] value=","
        value[2]: Whitespace[36,37] value=" "
        value[3]: Dimension[37,40] name="fr" value=1 integer name[38,40] value[37,38]
    declarations[1]: Declaration[43,67] name="grid-template-rows" name[43,61] value[63,67]
      value: Ident[63,67] value="auto"
    declarations[2]: Declaration[69,109] name="grid-template-areas" name[69,88] value[90,109]
      value: String[90,109] value="left center right" value[91,108]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: auto;
  grid-template-areas: "left center right";
}

```

## prints {"mode":"minify"}: code

```
a{grid-template-columns:repeat(3,1fr);grid-template-rows:auto;grid-template-areas:"left center right"}
```

## prints {"mode":"copy"}: code

```
a { grid-template-columns: repeat(3, 1fr); grid-template-rows: auto; grid-template-areas: "left center right"; }
```
