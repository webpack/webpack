## tokenizes: tokens

```
comment[0,8|2,8|0,2]// import[9,15] {[16,17] name[18,21] name[22,24] name[25,27] }[28,29] name[30,34] string[35,40|36,39]="foo" ;[40,41] import[42,48] {[49,50] name[51,53] name[54,56] name[57,59] }[60,61] name[62,66] string[67,72|68,71]="foo" ;[72,73] import[74,80] {[81,82] name[83,85] name[86,88] name[89,92] }[93,94] name[95,99] string[100,105|101,104]="foo" ;[105,106] end=107
```

## parses: tree

```
Program[0,107] sourceType="module"
  body[0]: ImportDeclaration[9,41]
    specifiers: ImportSpecifier[18,27]
      imported: Identifier[18,21] name="foo"
      local: Identifier[25,27] name="as"
    source: Literal[35,40] value="foo" raw="\"foo\""
  body[1]: ImportDeclaration[42,73]
    specifiers: ImportSpecifier[51,59]
      imported: Identifier[51,53] name="as"
      local: Identifier[57,59] name="as"
    source: Literal[67,72] value="foo" raw="\"foo\""
  body[2]: ImportDeclaration[74,106]
    specifiers: ImportSpecifier[83,92]
      imported: Identifier[83,85] name="as"
      local: Identifier[89,92] name="foo"
    source: Literal[100,105] value="foo" raw="\"foo\""
```

## parses: errors

```
warning[57,59]:var-redeclaration
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
throws: Identifier 'as' has already been declared (3:15)
```
