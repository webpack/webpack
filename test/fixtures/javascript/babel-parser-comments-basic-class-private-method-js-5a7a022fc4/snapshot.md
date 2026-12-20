## tokenizes: tokens

```
([0,1] comment[1,8|3,6|1,3]/* class[9,14] comment[15,22|17,20|15,17]/* {[23,24] comment[25,32|27,30|25,27]/* privateId[33,35|34,35]="f" comment[36,43|38,41|36,38]/* ([44,45] comment[45,52|47,50|45,47]/* name[53,54] comment[55,62|57,60|55,57]/* ,[62,63] comment[64,71|66,69|64,66]/* )[71,72] comment[73,80|75,78|73,75]/* {[81,82] comment[83,90|85,88|83,85]/* }[91,92] comment[93,101|95,99|93,95]/* }[102,103] comment[104,112|106,110|104,106]/* )[112,113] ;[113,114] end=116
```

## parses: tree

```
Program[0,116] sourceType="module"
  body: ExpressionStatement[0,114]
    expression: ClassExpression[9,103]
      body: ClassBody[23,103]
        body: MethodDefinition[33,92] kind="method"
          key: PrivateIdentifier[33,35] name="f"
          value: FunctionExpression[44,92]
            params: Identifier[53,54] name="a"
            body: BlockStatement[81,92]
```

## prints {"mode":"beautify"}: code

```
(
  class {
    #f(a) {}
  }
);
```

## prints {"mode":"minify"}: code

```
(class{#f(a){}});
```

## prints {"mode":"copy"}: code

```
(/* 1 */ class /* 2 */ { /* 3 */ #f /* 4 */ (/* 5 */ a /* 6 */, /* 7 */) /* 8 */ { /* 9 */ } /* 10 */ } /* 11 */);


```
