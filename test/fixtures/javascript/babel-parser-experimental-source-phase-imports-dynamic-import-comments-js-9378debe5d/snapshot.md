## tokenizes: tokens

```
comment[0,7|2,5|0,2]/* import[7,13] comment[13,20|15,18|13,15]/* .[20,21] comment[21,28|23,26|21,23]/* name[28,34] comment[34,41|36,39|34,36]/* ([41,42] comment[42,49|44,47|42,44]/* string[49,54|50,53]="foo" comment[54,61|56,59|54,56]/* ,[61,62] comment[63,70|65,68|63,65]/* )[70,71] comment[71,78|73,76|71,73]/* ;[78,79] end=80
```

## parses: tree

```
Program[0,80] sourceType="module"
  body: ExpressionStatement[7,79]
    expression: ImportExpression[7,71] phase="source"
      source: Literal[49,54] value="foo" raw="\"foo\""
```

## prints {"mode":"beautify"}: code

```
import.source("foo");
```

## prints {"mode":"copy"}: code

```
/* 0 */import/* 1 */./* 2 */source/* 3 */(/* 4 */"foo"/* 5 */, /* 6 */)/* 7 */;

```
