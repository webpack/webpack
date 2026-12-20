## tokenizes: tokens

```
comment[0,5|2,3|0,2]/* import[6,12] comment[13,18|15,16|13,15]/* name[19,20] comment[21,26|23,24|21,23]/* ,[26,27] comment[28,33|30,31|28,30]/* {[34,35] comment[36,41|38,39|36,38]/* name[42,43] comment[44,49|46,47|44,46]/* ,[49,50] comment[51,56|53,54|51,53]/* name[57,58] comment[59,64|61,62|59,61]/* name[65,67] comment[68,73|70,71|68,70]/* name[74,75] comment[76,82|78,80|76,78]/* }[83,84] comment[85,91|87,89|85,87]/* name[92,96] comment[97,103|99,101|97,99]/* string[104,109|105,108]="foo" ;[109,110] comment[111,116|113,114|111,113]/* import[117,123] comment[124,129|126,127|124,126]/* *[130,131] comment[132,137|134,135|132,134]/* name[138,140] comment[141,146|143,144|141,143]/* name[147,150] comment[151,156|153,154|151,153]/* name[157,161] comment[162,167|164,165|162,164]/* string[168,173|169,172]="foo" ;[173,174] end=175
```

## parses: tree

```
Program[0,175] sourceType="module"
  body[0]: ImportDeclaration[6,110]
    specifiers[0]: ImportDefaultSpecifier[19,20]
      local: Identifier[19,20] name="D"
    specifiers[1]: ImportSpecifier[42,43]
      imported: Identifier[42,43] name="A"
      local: Identifier[42,43] name="A"
    specifiers[2]: ImportSpecifier[57,75]
      imported: Identifier[57,58] name="B"
      local: Identifier[74,75] name="C"
    source: Literal[104,109] value="foo" raw="\"foo\""
  body[1]: ImportDeclaration[117,174]
    specifiers: ImportNamespaceSpecifier[130,150]
      local: Identifier[147,150] name="foo"
    source: Literal[168,173] value="foo" raw="\"foo\""
```

## prints {"mode":"beautify"}: code

```
import D, { A, B as C } from "foo";
import * as foo from "foo";
```

## prints {"mode":"minify"}: code

```
import D,{A,B as C}from"foo";import*as foo from"foo";
```

## prints {"mode":"copy"}: code

```
/*1*/ import /*2*/ D /*3*/, /*4*/ { /*5*/ A /*6*/, /*7*/ B /*8*/ as /*9*/ C /*10*/ } /*11*/ from /*12*/ "foo";
/*1*/ import /*2*/ * /*3*/ as /*4*/ foo /*5*/ from /*6*/ "foo";

```
