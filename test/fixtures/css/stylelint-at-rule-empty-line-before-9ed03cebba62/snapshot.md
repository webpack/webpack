## tokenizes: tokens

```
whitespace[0,7] at-keyword[7,10|8,10] whitespace[10,11] ident[11,15] whitespace[15,16] left-curly-bracket[16,17] right-curly-bracket[17,18] whitespace[18,26] at-keyword[26,31|27,31] whitespace[31,32] left-curly-bracket[32,33] whitespace[33,40] right-curly-bracket[40,41] whitespace[41,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules[0]: AtRule[7,18] name="if" name[8,10] block[16,18]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,15] value="true"
    prelude[2]: Whitespace[15,16] value=" "
  rules[1]: AtRule[26,41] name="else" name[27,31] block[32,41]
    prelude: Whitespace[31,32] value=" "
```

## prints {"mode":"beautify"}: code

```
@if true {
}

@else {
}

```

## prints {"mode":"minify"}: code

```
@if true{}@else{}
```

## prints {"mode":"copy"}: code

```

      @if true {}

      @else {
      }
    
```
