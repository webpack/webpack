## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,9|4,8] comment[9,17|11,15|9,11]/* dimension[17,21|17,19|19,21]integer comment[21,29|23,27|21,23]/* comma[29,30] comment[30,38|32,36|30,32]/* string[38,44|39,43] comment[44,52|46,50|44,46]/* function[52,57|52,56] comment[57,65|59,63|57,59]/* ident[65,66] comment[66,74|68,72|66,68]/* right-parenthesis[74,75] comment[75,83|77,81|75,77]/* comma[83,84] comment[84,92|86,90|84,86]/* percentage[92,95|92,94]integer comment[95,103|97,101|95,97]/* right-parenthesis[103,104] right-curly-bracket[104,105] end=105
```

## parses: tree

```
Stylesheet[0,105]
  rules: QualifiedRule[0,105] block[1,105]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,104] name="p" name[2,3] value[4,104]
      value: Function[4,104] name="test" name[4,8]
        value[0]: Dimension[17,21] name="px" value=10 integer name[19,21] value[17,19]
        value[1]: Comma[29,30] value=","
        value[2]: String[38,44] value="test" value[39,43]
        value[3]: Function[52,75] name="test" name[52,56]
          value: Ident[65,66] value="x"
        value[4]: Comma[83,84] value=","
        value[5]: Percentage[92,95] value=89 integer value[92,94]
```

## prints {"mode":"beautify"}: code

```
a {
  p: test(
    /*test*/ 10px /*test*/,
    /*test*/ "test" /*test*/ test(/*test*/ x /*test*/) /*test*/,
    /*test*/ 89% /*test*/
  );
}

```

## prints {"mode":"minify"}: code

```
a{p:test(10px,"test"test(x),89%)}
```

## prints {"mode":"copy"}: code

```
a{p:test(/*test*/10px/*test*/,/*test*/'test'/*test*/test(/*test*/x/*test*/)/*test*/,/*test*/89%/*test*/)}
```
