## tokenizes: tokens

```
([0,1] class[1,6] comment[7,14|9,12|7,9]/* {[15,16] comment[17,24|19,22|17,19]/* name[25,31] comment[32,39|34,37|32,34]/* {[40,41] comment[41,48|43,46|41,43]/* }[48,49] comment[50,57|52,55|50,52]/* }[58,59] comment[60,67|62,65|60,62]/* )[67,68] ;[68,69] end=70
```

## parses: tree

```
Program[0,70] sourceType="module"
  body: ExpressionStatement[0,69]
    expression: ClassExpression[1,59]
      body: ClassBody[15,59]
        body: StaticBlock[25,49]
```

## prints {"mode":"beautify"}: code

```
(
  class {
    static {}
  }
);
```

## prints {"mode":"minify"}: code

```
(class{static{}});
```

## prints {"mode":"copy"}: code

```
(class /* 1 */ { /* 2 */ static /* 3 */ {/* 4 */} /* 5 */ } /* 6 */);

```
