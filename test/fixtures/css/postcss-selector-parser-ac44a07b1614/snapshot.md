## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,5] delim[5,6] string[6,12|7,11] whitespace[12,13] ident[13,14] whitespace[14,15] right-square-bracket[15,16] left-curly-bracket[16,17] ident[17,22] colon[22,23] ident[23,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[16,27]
    prelude: SimpleBlock[0,16] value="["
      value[0]: Ident[1,5] value="href"
      value[1]: Delim[5,6] value="="
      value[2]: String[6,12] value="test" value[7,11]
      value[3]: Whitespace[12,13] value=" "
      value[4]: Ident[13,14] value="i"
      value[5]: Whitespace[14,15] value=" "
    declarations: Declaration[17,26] name="color" name[17,22] value[23,26]
      value: Ident[23,26] value="red"
```

## prints {"mode":"beautify"}: code

```
[href="test" i] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[href=test i]{color:red}
```

## prints {"mode":"copy"}: code

```
[href="test" i ]{color:red}
```
