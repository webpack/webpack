## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] function[6,11|6,10] whitespace[11,12] dimension[12,15|12,13|13,15]integer whitespace[15,17] delim[17,18] whitespace[18,20] dimension[20,23|20,21|21,23]integer whitespace[23,24] right-parenthesis[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[1,26]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,25] name="--x" name[2,5] value[6,25]
      value: Function[6,25] name="calc" name[6,10]
        value[0]: Whitespace[11,12] value=" "
        value[1]: Dimension[12,15] name="px" value=1 integer name[13,15] value[12,13]
        value[2]: Whitespace[15,17] value="  "
        value[3]: Delim[17,18] value="+"
        value[4]: Whitespace[18,20] value="  "
        value[5]: Dimension[20,23] name="px" value=2 integer name[21,23] value[20,21]
        value[6]: Whitespace[23,24] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
  --x: calc( 1px  +  2px );
}
```

## prints {"mode":"minify"}: code

```
a{--x:calc(1px + 2px)}
```

## prints {"mode":"copy"}: code

```
a{--x:calc( 1px  +  2px )}
```
