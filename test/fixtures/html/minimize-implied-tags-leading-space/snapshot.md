## tokenizes: tokens

```
open[0,6|1,5] open[6,12|7,11] open[12,19|13,18] text[19,20] close[20,28|22,27] close[28,35|30,34] open[35,41|36,40] text[41,55] close[55,62|57,61] close[62,69|64,68] text[69,70] end=70
```

## parses: tree

```
Document[0,70]
  childNodes: Element[0,70] name="html" name[1,5] content[6,70] startTag[0,6]
    childNodes[0]: Element[6,28] name="head" name[7,11] content[12,28] startTag[6,12]
      childNodes: Element[12,28] name="title" name[13,18] content[19,20] startTag[12,19] endTag[20,28]
        childNodes: Text[19,20] value="L"
    childNodes[1]: Element[35,70] name="body" name[36,40] content[41,70] startTag[35,41]
      childNodes: Text[41,70] value=" leading space\n"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<html><head><title>L</title></head><body> leading space
</body></html>
```

## prints {"mode":"minify"}: code

```
<head><title>L</title></head><body> leading space
</body></html>
```

## prints {"mode":"minify","removeImpliedTags":true}: code

```
<title>L</title><body> leading space

```

## prints {"mode":"copy"}: code

```
<html><head><title>L</title></head><body> leading space</body></html>

```
