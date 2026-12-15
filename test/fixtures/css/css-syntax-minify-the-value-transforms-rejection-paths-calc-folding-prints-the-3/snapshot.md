## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,9|4,8] dimension[9,14|9,12|12,14]number whitespace[14,15] delim[15,16] whitespace[16,17] dimension[17,20|17,18|18,20]integer right-parenthesis[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[1,22]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,21] name="x" name[2,3] value[4,21]
      value: Function[4,21] name="calc" name[4,8]
        value[0]: Dimension[9,14] name="cm" value=4.5 name[12,14] value[9,12]
        value[1]: Whitespace[14,15] value=" "
        value[2]: Delim[15,16] value="+"
        value[3]: Whitespace[16,17] value=" "
        value[4]: Dimension[17,20] name="cm" value=0 integer name[18,20] value[17,18]
```

## prints {"mode":"beautify"}: code

```
a {
  x: calc(4.5cm + 0cm);
}

```

## prints {"mode":"minify"}: code

```
a{x:4.5cm}
```

## prints {"mode":"minify","convertLengthUnits":true}: code

```
a{x:45mm}
```

## prints {"mode":"copy"}: code

```
a{x:calc(4.5cm + 0cm)}
```
