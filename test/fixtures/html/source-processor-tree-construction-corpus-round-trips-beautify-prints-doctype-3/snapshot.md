## tokenizes: tokens

```
doctype[0,50|10,14|23,48|-1,-1] open[50,56|51,55] close[56,63|58,62] end=63
```

## parses: tree

```
Document[0,0]
  childNodes[0]: Doctype[0,50] name="html" publicId[23,48]
  childNodes[1]: Element[50,63] name="html" name[51,55] content[56,56] startTag[50,56] endTag[56,63]
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,50]:unknown-doctype
```

## prints {"mode":"minify"}: code

```
<!doctype html PUBLIC "-//W3C//DTD HTML 4.01//EN"></html>
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.01//EN"><html></html>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes[0]: Doctype[0,50] name="html" publicId[23,48]
  childNodes[1]: Element[50,63] name="html" name[51,55] content[56,56] startTag[50,56] endTag[56,63]
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,50]:unknown-doctype
```
