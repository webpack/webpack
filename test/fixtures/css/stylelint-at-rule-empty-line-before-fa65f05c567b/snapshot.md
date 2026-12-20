## tokenizes: tokens

```
whitespace[0,7] at-keyword[7,10|8,10] whitespace[10,11] left-parenthesis[11,12] ident[12,16] right-parenthesis[16,17] whitespace[17,24] left-curly-bracket[24,25] right-curly-bracket[25,26] whitespace[26,34] at-keyword[34,37|35,37] whitespace[37,38] left-parenthesis[38,39] ident[39,44] right-parenthesis[44,45] whitespace[45,46] left-curly-bracket[46,47] whitespace[47,54] right-curly-bracket[54,55] whitespace[55,60] end=60
```

## parses: tree

```
Stylesheet[0,60]
  rules[0]: AtRule[7,26] name="if" name[8,10] block[24,26]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: SimpleBlock[11,17] value="("
      value: Ident[12,16] value="true"
    prelude[2]: Whitespace[17,24] value="\n      "
  rules[1]: AtRule[34,55] name="if" name[35,37] block[46,55]
    prelude[0]: Whitespace[37,38] value=" "
    prelude[1]: SimpleBlock[38,45] value="("
      value: Ident[39,44] value="false"
    prelude[2]: Whitespace[45,46] value=" "
```

## prints {"mode":"beautify"}: code

```
@if (true) {
}

@if (false) {
}

```

## prints {"mode":"minify"}: code

```
@if (true){}@if (false){}
```

## prints {"mode":"copy"}: code

```

      @if (true)
      {}

      @if (false) {
      }
    
```
