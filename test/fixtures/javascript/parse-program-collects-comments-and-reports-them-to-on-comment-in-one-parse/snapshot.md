## tokenizes: tokens

```
comment[0,3|2,3|0,2]#! comment[4,11|6,9|4,6]/* name[12,13] ;[13,14] comment[15,19|17,19|15,17]// end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body: ExpressionStatement[12,14]
    expression: Identifier[12,13] name="b"
```

## prints {"mode":"beautify"}: code

```
#!x
b;
```

## prints {"mode":"copy"}: code

```
#!x
/* a */ b; // c
```

## parses {"entry":"parse","options":{"sourceType":"script"},"visit":true}: estree

```
Program[0,19](body=[ExpressionStatement[12,14](expression=Identifier[12,13](name="b"))] sourceType="script")
```

## parses {"entry":"parse","options":{"sourceType":"script"},"visit":true}: callbacks

```
comment[0,3|2,3|0,2]#! comment[4,11|6,9|4,6]/* name[12,13] ;[13,14] comment[15,19|17,19|15,17]// eof[19,19]
```
