## tokenizes: tokens

```
open[0,3|1,2] text[3,4] attr[7,8|10,11|9,10|11,12]' error[12,12]:eof-in-tag open[4,12|5,6] end=12
```

## parses: tree

```
Document[0,12]
  childNodes: Element[0,12] name="r" name[1,2] content[3,12] startTag[0,3]
    childNodes: Text[3,4] value="x"
```

## parses: errors

```
error[12,12]:eof-in-tag
```

## prints {"mode":"beautify"}: code

```
<r>x</r>
```

## prints {"mode":"copy"}: code

```
<r>x<y a='1'
```
