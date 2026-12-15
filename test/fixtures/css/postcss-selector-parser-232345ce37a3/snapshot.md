## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,5] delim[5,6] whitespace[6,9] right-square-bracket[9,10] left-curly-bracket[10,11] ident[11,16] colon[16,17] ident[17,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[10,21]
    prelude: SimpleBlock[0,10] value="["
      value[0]: Ident[1,5] value="href"
      value[1]: Delim[5,6] value="="
      value[2]: Whitespace[6,9] value="\n\t "
    declarations: Declaration[11,20] name="color" name[11,16] value[17,20]
      value: Ident[17,20] value="red"
```

## prints {"mode":"beautify"}: code

```
[href=] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[href=]{color:red}
```

## prints {"mode":"copy"}: code

```
[href=
	 ]{color:red}
```
