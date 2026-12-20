## tokenizes: tokens

```
([0,1] comment[1,8|3,6|1,3]/* {[9,10] comment[11,18|13,16|11,13]/* name[19,20] comment[21,28|23,26|21,23]/* ([29,30] comment[30,37|32,35|30,32]/* name[38,39] comment[40,47|42,45|40,42]/* ,[47,48] comment[49,56|51,54|49,51]/* )[56,57] comment[58,65|60,63|58,60]/* {[66,67] comment[68,75|70,73|68,70]/* }[76,77] comment[78,85|80,83|78,80]/* }[86,87] comment[88,96|90,94|88,90]/* )[96,97] ;[97,98] end=99
```

## parses: tree

```
Program[0,99] sourceType="module"
  body: ExpressionStatement[0,98]
    expression: ObjectExpression[9,87]
      properties: Property[19,77] method kind="init"
        key: Identifier[19,20] name="f"
        value: FunctionExpression[29,77]
          params: Identifier[38,39] name="a"
          body: BlockStatement[66,77]
```

## prints {"mode":"beautify"}: code

```
({ f(a) {} });
```

## prints {"mode":"minify"}: code

```
({f(a){}});
```

## prints {"mode":"copy"}: code

```
(/* 1 */ { /* 2 */ f /* 3 */ (/* 4 */ a /* 5 */, /* 6 */) /* 7 */ { /* 8 */ } /* 9 */ } /* 10 */);

```
