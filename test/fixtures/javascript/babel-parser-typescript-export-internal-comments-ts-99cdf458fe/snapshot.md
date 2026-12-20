## tokenizes: tokens

```
comment[0,5|2,3|0,2]/* export[6,12] comment[13,18|15,16|13,15]/* {[19,20] comment[21,26|23,24|21,23]/* name[27,28] comment[29,34|31,32|29,31]/* ,[34,35] comment[36,41|38,39|36,38]/* name[42,43] comment[44,49|46,47|44,46]/* name[50,52] comment[53,58|55,56|53,55]/* name[59,60] comment[61,66|63,64|61,63]/* }[67,68] comment[69,74|71,72|69,71]/* name[75,79] comment[80,86|82,84|80,82]/* string[87,92|88,91]="foo" ;[92,93] comment[94,99|96,97|94,96]/* export[100,106] comment[107,112|109,110|107,109]/* *[113,114] comment[115,120|117,118|115,117]/* name[121,125] comment[126,131|128,129|126,128]/* string[132,137|133,136]="foo" end=138
```

## parses: tree

```
Program[0,138] sourceType="module"
  body[0]: ExportNamedDeclaration[6,93]
    specifiers[0]: ExportSpecifier[27,28]
      local: Identifier[27,28] name="A"
      exported: Identifier[27,28] name="A"
    specifiers[1]: ExportSpecifier[42,60]
      local: Identifier[42,43] name="B"
      exported: Identifier[59,60] name="C"
    source: Literal[87,92] value="foo" raw="\"foo\""
  body[1]: ExportAllDeclaration[100,137]
    source: Literal[132,137] value="foo" raw="\"foo\""
```

## prints {"mode":"beautify"}: code

```
export { A, B as C } from "foo";
export * from "foo";
```

## prints {"mode":"minify"}: code

```
export{A,B as C}from"foo";export*from"foo";
```

## prints {"mode":"copy"}: code

```
/*1*/ export /*2*/ { /*3*/ A /*4*/, /*5*/ B /*6*/ as /*7*/ C /*8*/ } /*9*/ from /*10*/ "foo";
/*1*/ export /*2*/ * /*3*/ from /*4*/ "foo"

```
