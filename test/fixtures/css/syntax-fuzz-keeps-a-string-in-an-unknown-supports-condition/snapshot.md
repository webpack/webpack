## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] left-square-bracket[11,12] delim[12,13] string[13,16|14,15] right-square-bracket[16,17] right-parenthesis[17,18] left-curly-bracket[18,19] at-keyword[19,35|20,35] comment[35,39|37,37|35,37]/* left-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: AtRule[0,40] name="supports" name[1,9] block[18,40]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,18] value="("
      value: SimpleBlock[11,17] value="["
        value[0]: Delim[12,13] value="="
        value[1]: String[13,16] value="a" value[14,15]
    rules: AtRule[19,40] name="view-transition" name[20,35] block[39,40]
```

## prints {"mode":"beautify"}: code

```
@supports ([="a"]) {
  @view-transition /**/ {
  }
}

```

## prints {"mode":"minify"}: code

```
@supports([="a"]){@view-transition{}}
```

## prints {"mode":"copy"}: code

```
@supports ([="a"]){@view-transition/**/{
```
