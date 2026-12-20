## tokenizes: tokens

```
switch[0,6] ([7,8] name[8,9] )[9,10] comment[10,15|12,13|10,12]/* {[16,17] comment[18,23|20,21|18,20]/* }[24,25] comment[26,31|28,29|26,28]/* end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body: SwitchStatement[0,25]
    discriminant: Identifier[8,9] name="c"
```

## prints {"mode":"beautify"}: code

```
switch (c) {}
```

## prints {"mode":"minify"}: code

```
switch(c){}
```

## prints {"mode":"copy"}: code

```
switch (c)/*1*/ { /*2*/ } /*3*/

```
