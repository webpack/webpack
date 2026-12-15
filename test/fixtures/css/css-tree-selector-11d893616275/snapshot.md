## tokenizes: tokens

```
colon[0,1] function[1,11|1,10] comment[11,19|13,17|11,13]/* dimension[19,21|19,20|20,21]integer comment[21,29|23,27|21,23]/* delim[29,30] comment[30,38|32,36|30,32]/* number[38,39]integer comment[39,47|41,45|39,41]/* right-parenthesis[47,48] left-curly-bracket[48,49] ident[49,54] colon[54,55] ident[55,58] right-curly-bracket[58,59] end=59
```

## parses: tree

```
Stylesheet[0,59]
  rules: QualifiedRule[0,59] block[48,59]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,48] name="nth-child" name[1,10]
      value[0]: Dimension[19,21] name="n" value=2 integer name[20,21] value[19,20]
      value[1]: Delim[29,30] value="+"
      value[2]: Number[38,39] value=1 integer value[38,39]
    declarations: Declaration[49,58] name="color" name[49,54] value[55,58]
      value: Ident[55,58] value="red"
```

## prints {"mode":"beautify"}: code

```
:nth-child(/*test*/2n/*test*/+/*test*/1/*test*/) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:nth-child(2n+/**/1){color:red}
```

## prints {"mode":"copy"}: code

```
:nth-child(/*test*/2n/*test*/+/*test*/1/*test*/){color:red}
```
