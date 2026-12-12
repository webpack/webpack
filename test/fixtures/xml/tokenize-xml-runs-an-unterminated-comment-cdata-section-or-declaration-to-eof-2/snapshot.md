## tokenizes: tokens

```
text[0,1] comment[1,13|10,13|1,10]<![CDATA[ end=13
```

## parses: tree

```
Document[0,13]
  childNodes: Comment[1,13] value="<c>"
```

## prints {"mode":"beautify"}: code

```
<![CDATA[<c>
```

## prints {"mode":"copy"}: code

```
a<![CDATA[<c>
```
