## tokenizes: tokens

```
([0,1] class[1,6] comment[7,14|9,12|7,9]/* {[15,16] comment[17,24|19,22|17,19]/* name[25,31] comment[32,39|34,37|32,34]/* *[40,41] comment[42,49|44,47|42,44]/* name[50,51] comment[52,59|54,57|52,54]/* ([60,61] comment[61,68|63,66|61,63]/* )[68,69] comment[70,77|72,75|70,72]/* {[78,79] comment[80,87|82,85|80,82]/* }[88,89] comment[90,97|92,95|90,92]/* }[98,99] comment[100,108|102,106|100,102]/* )[108,109] ;[109,110] end=112
```

## parses: tree

```
Program[0,112] sourceType="module"
  body: ExpressionStatement[0,110]
    expression: ClassExpression[1,99]
      body: ClassBody[15,99]
        body: MethodDefinition[25,89] static kind="method"
          key: Identifier[50,51] name="f"
          value: FunctionExpression[60,89] generator
            body: BlockStatement[78,89]
```

## prints {"mode":"beautify"}: code

```
(
  class {
    static * f() {}
  }
);
```

## prints {"mode":"minify"}: code

```
(class{static*f(){}});
```

## prints {"mode":"copy"}: code

```
(class /* 1 */ { /* 2 */ static /* 3 */ * /* 4 */ f /* 5 */ (/* 6 */) /* 7 */ { /* 8 */ } /* 9 */ } /* 10 */);


```
