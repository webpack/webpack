## tokenizes: tokens

```
comment[0,21|2,19|0,2]<? comment[21,42|23,40|21,23]<? end=42
```

## parses: tree

```
Document[0,42]
  childNodes[0]: ProcessingInstruction[0,21] name="xml" value="version=\"1.0\""
  childNodes[1]: ProcessingInstruction[21,42] name="xml" value="version=\"1.0\""
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0"?><?xml version="1.0"?>
```
