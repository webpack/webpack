## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,5] whitespace[5,6] comment[6,16|8,14|6,8]/* whitespace[16,17] delim[17,18] whitespace[18,19] comment[19,33|21,31|19,21]/* whitespace[33,34] right-square-bracket[34,35] left-curly-bracket[35,36] ident[36,41] colon[41,42] ident[42,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[0,46] block[35,46]
    prelude: SimpleBlock[0,35] value="["
      value[0]: Ident[1,5] value="href"
      value[1]: Whitespace[5,6] value=" "
      value[2]: Whitespace[16,17] value=" "
      value[3]: Delim[17,18] value="|"
      value[4]: Whitespace[18,19] value=" "
      value[5]: Whitespace[33,34] value=" "
    declarations: Declaration[36,45] name="color" name[36,41] value[42,45]
      value: Ident[42,45] value="red"
```

## prints {"mode":"beautify"}: code

```
[href /* name */ | /* operator */ ] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[href |]{color:red}
```

## prints {"mode":"copy"}: code

```
[href /* name */ | /* operator */ ]{color:red}
```
