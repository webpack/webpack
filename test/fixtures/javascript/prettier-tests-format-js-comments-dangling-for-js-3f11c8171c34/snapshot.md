## tokenizes: tokens

```
for[0,3] comment[4,14|6,14|4,6]// ([15,16] ;[16,17] ;[17,18] )[18,19] ;[19,20] for[22,25] comment[26,39|28,37|26,28]/* ([39,40] ;[40,41] ;[41,42] )[42,43] ;[43,44] end=45
```

## parses: tree

```
Program[0,45] sourceType="module"
  body[0]: ForStatement[0,20]
    body: EmptyStatement[19,20]
  body[1]: ForStatement[22,44]
    body: EmptyStatement[43,44]
```

## prints {"mode":"beautify"}: code

```
for (;;) ;

for (;;) ;
```

## prints {"mode":"minify"}: code

```
for(;;);for(;;);
```

## prints {"mode":"copy"}: code

```
for // comment
(;;);

for /* comment */(;;);

```
