## tokenizes: tokens

```
text[0,1] comment[1,12|3,10|1,3]<? text[12,13] end=13
```

## parses: tree

```
Document[0,13]
  childNodes: ProcessingInstruction[1,12] name="pi" value="data"
```

## prints {"xml":true,"mode":"minify"}: code

```
<?pi data?>
```
