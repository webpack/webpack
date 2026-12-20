## tokenizes: tokens

```
comment[0,38|2,36|0,2]<? comment[38,59|40,57|38,40]<? open[59,66|60,64|64,65]/ comment[66,74|68,72|66,68]<? end=74
```

## parses: tree

```
Document[0,74]
  childNodes[0]: ProcessingInstruction[0,38] name="xml" value="version=\"1.0\" encoding=\"UTF-8\""
  childNodes[1]: ProcessingInstruction[38,59] name="build" value="mode=\"fast\""
  childNodes[2]: Element[59,66] name="root" selfClosing name[60,64] content[66,66] startTag[59,66]
  childNodes[3]: ProcessingInstruction[66,74] name="done"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8"?><?build mode="fast"?><root/><?done?>
```

## prints {"mode":"minify"}: code

```
<?build mode="fast"?><root/><?done?>
```
