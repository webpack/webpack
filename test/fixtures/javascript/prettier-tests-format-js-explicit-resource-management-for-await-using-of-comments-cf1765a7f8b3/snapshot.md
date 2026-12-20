## tokenizes: tokens

```
comment[0,5|2,3|0,2]/* for[6,9] comment[10,17|12,15|10,12]/* name[18,23] comment[24,29|26,27|24,26]/* ([30,31] comment[32,37|34,35|32,34]/* name[38,43] comment[44,49|46,47|44,46]/* name[50,52] comment[53,58|55,56|53,55]/* name[59,61] comment[62,67|64,65|62,64]/* name[68,70] comment[71,76|73,74|71,73]/* )[76,77] comment[78,83|80,81|78,80]/* ;[83,84] end=85
```

## parses: tree

```
Program[0,85] sourceType="module"
  body: ForOfStatement[6,84] await
    left: VariableDeclaration[38,52] kind="using"
      declarations: VariableDeclarator[50,52]
        id: Identifier[50,52] name="fo"
    right: Identifier[68,70] name="of"
    body: EmptyStatement[83,84]
```

## prints {"mode":"beautify"}: code

```
for await (using fo of of) ;
```

## prints {"mode":"minify"}: code

```
for await(using fo of of);
```

## prints {"mode":"copy"}: code

```
/*1*/ for /* 2 */ await /*3*/ ( /*4*/ using /*5*/ fo /*6*/ of /*7*/ of /*8*/) /*9*/;

```
