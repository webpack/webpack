## tokenizes: tokens

```
([0,1] comment[1,8|3,6|1,3]/* class[9,14] comment[15,22|17,20|15,17]/* {[23,24] comment[25,32|27,30|25,27]/* name[33,34] comment[35,42|37,40|35,37]/* ([43,44] comment[44,51|46,49|44,46]/* name[52,53] comment[54,61|56,59|54,56]/* ,[61,62] comment[63,70|65,68|63,65]/* )[70,71] comment[72,79|74,77|72,74]/* {[80,81] comment[82,89|84,87|82,84]/* }[90,91] comment[92,100|94,98|92,94]/* }[101,102] comment[103,111|105,109|103,105]/* )[111,112] ;[112,113] ([114,115] class[115,120] comment[121,128|123,126|121,123]/* {[129,130] comment[131,138|133,136|131,133]/* privateId[139,141|140,141]="f" comment[142,149|144,147|142,144]/* ([150,151] comment[151,158|153,156|151,153]/* name[159,160] comment[161,168|163,166|161,163]/* ,[168,169] comment[170,177|172,175|170,172]/* )[177,178] comment[179,186|181,184|179,181]/* {[187,188] comment[189,196|191,194|189,191]/* }[197,198] comment[199,206|201,204|199,201]/* }[207,208] comment[209,217|211,215|209,211]/* )[217,218] ;[218,219] end=220
```

## parses: tree

```
Program[0,220] sourceType="module"
  body[0]: ExpressionStatement[0,113]
    expression: ClassExpression[9,102]
      body: ClassBody[23,102]
        body: MethodDefinition[33,91] kind="method"
          key: Identifier[33,34] name="f"
          value: FunctionExpression[43,91]
            params: Identifier[52,53] name="a"
            body: BlockStatement[80,91]
  body[1]: ExpressionStatement[114,219]
    expression: ClassExpression[115,208]
      body: ClassBody[129,208]
        body: MethodDefinition[139,198] kind="method"
          key: PrivateIdentifier[139,141] name="f"
          value: FunctionExpression[150,198]
            params: Identifier[159,160] name="a"
            body: BlockStatement[187,198]
```

## prints {"mode":"beautify"}: code

```
(
  class {
    f(a) {}
  }
);
(
  class {
    #f(a) {}
  }
);
```

## prints {"mode":"minify"}: code

```
(class{f(a){}});(class{#f(a){}});
```

## prints {"mode":"copy"}: code

```
(/* 1 */ class /* 2 */ { /* 3 */ f /* 4 */ (/* 5 */ a /* 6 */, /* 7 */) /* 8 */ { /* 9 */ } /* 10 */ } /* 11 */);
(class /* 1 */ { /* 2 */ #f /* 3 */ (/* 4 */ a /* 5 */, /* 6 */) /* 7 */ { /* 8 */ } /* 9 */ } /* 10 */);

```
