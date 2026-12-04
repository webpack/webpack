## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,25|16,24] text[25,26] close[26,37|28,36] end=37
```

## parses: tree

```
Document[0,0]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[15,37] name="textarea" name[16,24] content[25,26] startTag[15,25] endTag[26,37]
```

## prints {"mode":"minify"}: code

```
<!doctype html><textarea></textarea>
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html><textarea></textarea>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[15,37] name="textarea" name[16,24] content[25,26] startTag[15,25] endTag[26,37]
```
