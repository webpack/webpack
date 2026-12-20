## tokenizes: tokens

```
text[0,1] comment[1,10|3,10|1,3]<! end=10
```

## parses: tree

```
Document[0,10]
  childNodes: Comment[1,10] value="ELEMENT"
```

## prints {"mode":"beautify"}: code

```
<!ELEMENT>
```

## prints {"mode":"copy"}: code

```
a<!ELEMENT
```
