## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,13|8,12] dimension[13,16|13,14|14,16]integer whitespace[16,17] delim[17,18] whitespace[18,19] dimension[19,22|19,20|20,22]integer right-parenthesis[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[1,24]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,23] name="width" name[2,7] value[8,23]
      value: Function[8,23] name="calc" name[8,12]
        value[0]: Dimension[13,16] name="px" value=1 integer name[14,16] value[13,14]
        value[1]: Whitespace[16,17] value=" "
        value[2]: Delim[17,18] value="+"
        value[3]: Whitespace[18,19] value=" "
        value[4]: Dimension[19,22] name="em" value=1 integer name[20,22] value[19,20]
```

## prints {"mode":"beautify"}: code

```
a {
  width: calc(1px + 1em);
}

```

## prints {"mode":"minify"}: code

```
a{width:calc(1px + 1em)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 40"]}}: code

```
a{width:calc(1px + 1em)}
```

## prints {"mode":"copy"}: code

```
a{width:calc(1px + 1em)}
```
