## tokenizes: tokens

```
warning[1,2]:newline-in-string bad-string[0,1|1,1] whitespace[1,2] at-keyword[2,11|3,11] left-parenthesis[11,12] ident[12,15] right-parenthesis[15,16] left-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[16,17]
    prelude[0]: BadString[0,1] value="'" value[1,1]
    prelude[1]: Whitespace[1,2] value="\n"
    prelude[2]: AtKeyword[2,11] value="mediavar" name[3,11]
    prelude[3]: SimpleBlock[11,16] value="("
      value: Ident[12,15] value="--x"
```

## parses: errors

```
warning[1,2]:newline-in-string
```

## prints {"mode":"beautify"}: code

```
'
 @mediavar/**/(--x) {
}

```

## prints {"mode":"copy"}: code

```
'
@mediavar(--x){
```
