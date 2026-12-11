## tokenizes: tokens

```
comment[0,7|2,5|0,2]/* function[8,16] comment[17,24|19,22|17,19]/* name[25,26] comment[27,34|29,32|27,29]/* ([35,36] comment[36,43|38,41|36,38]/* name[44,45] comment[46,53|48,51|46,48]/* ,[53,54] comment[55,62|57,60|55,57]/* )[62,63] comment[64,71|66,69|64,66]/* {[72,73] comment[74,81|76,79|74,76]/* }[82,83] comment[84,91|86,89|84,86]/* ([92,93] comment[93,100|95,98|93,95]/* function[101,109] comment[110,117|112,115|110,112]/* name[118,119] comment[120,127|122,125|120,122]/* ([128,129] comment[129,136|131,134|129,131]/* name[137,138] comment[139,146|141,144|139,141]/* ,[146,147] comment[148,155|150,153|148,150]/* )[155,156] comment[157,164|159,162|157,159]/* {[165,166] comment[167,174|169,172|167,169]/* }[175,176] comment[177,184|179,182|177,179]/* )[184,185] ;[185,186] end=189
```

## parses: tree

```
Program[0,189] sourceType="module"
  body[0]: FunctionDeclaration[8,83]
    id: Identifier[25,26] name="f"
    params: Identifier[44,45] name="a"
    body: BlockStatement[72,83]
  body[1]: ExpressionStatement[92,186]
    expression: FunctionExpression[101,176]
      id: Identifier[118,119] name="f"
      params: Identifier[137,138] name="a"
      body: BlockStatement[165,176]
```

## prints {"mode":"beautify"}: code

```
function f(a) {}
(function f(a) {});
```

## prints {"mode":"minify"}: code

```
function f(a){}(function f(a){});
```

## prints {"mode":"copy"}: code

```
/* 1 */ function /* 2 */ f /* 3 */ (/* 4 */ a /* 5 */, /* 6 */) /* 7 */ { /* 8 */ } /* 9 */
(/* 1 */ function /* 2 */ f /* 3 */ (/* 4 */ a /* 5 */, /* 6 */) /* 7 */ { /* 8 */ } /* 9 */);



```
