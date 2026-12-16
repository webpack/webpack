## tokenizes: tokens

```
import[0,6] ([6,7] comment[7,18|9,16|7,9]/* string[19,30|20,29]="something" )[30,31] import[33,39] ([39,40] string[40,51|41,50]="something" comment[52,63|54,61|52,54]/* )[63,64] import[66,72] ([72,73] comment[73,84|75,82|73,75]/* string[85,96|86,95]="something" comment[97,108|99,106|97,99]/* )[108,109] import[111,117] ([117,118] string[118,129|119,128]="something" comment[130,141|132,139|130,132]/* +/-[142,143] string[144,150|145,149]="else" )[150,151] import[153,159] ([159,160] comment[163,174|165,172|163,165]/* string[177,188|178,187]="something" comment[191,202|193,200|191,193]/* )[203,204] name[206,210] ([210,211] import[214,220] ([220,221] comment[221,232|223,230|221,223]/* string[237,248|238,247]="something" )[251,252] )[253,254] end=255
```

## parses: tree

```
Program[0,255] sourceType="module"
  body[0]: ExpressionStatement[0,31]
    expression: ImportExpression[0,31]
      source: Literal[19,30] value="something" raw="'something'"
  body[1]: ExpressionStatement[33,64]
    expression: ImportExpression[33,64]
      source: Literal[40,51] value="something" raw="'something'"
  body[2]: ExpressionStatement[66,109]
    expression: ImportExpression[66,109]
      source: Literal[85,96] value="something" raw="'something'"
  body[3]: ExpressionStatement[111,151]
    expression: ImportExpression[111,151]
      source: BinaryExpression[118,150] operator="+"
        left: Literal[118,129] value="something" raw="'something'"
        right: Literal[144,150] value="else" raw="'else'"
  body[4]: ExpressionStatement[153,204]
    expression: ImportExpression[153,204]
      source: Literal[177,188] value="something" raw="'something'"
  body[5]: ExpressionStatement[206,254]
    expression: CallExpression[206,254]
      callee: Identifier[206,210] name="wrap"
      arguments: ImportExpression[214,252]
        source: Literal[237,248] value="something" raw="'something'"
```

## prints {"mode":"beautify"}: code

```
import("something");

import("something");

import("something");

import("something" + "else");

import("something");

wrap(import("something"));
```

## prints {"mode":"minify"}: code

```
import("something");import("something");import("something");import("something"+"else");import("something");wrap(import("something"));
```

## prints {"mode":"copy"}: code

```
import(/* Hello */ 'something')

import('something' /* Hello */)

import(/* Hello */ 'something' /* Hello */)

import('something' /* Hello */ + 'else')

import(
  /* Hello */
  'something'
  /* Hello */
)

wrap(
  import(/* Hello */
    'something'
  )
)

```
