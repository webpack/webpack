## tokenizes: tokens

```
warning[27,28]:abrupt-doctype-system-identifier doctype[0,28|10,14|23,24|27,27]! text[28,29] end=29
```

## parses: tree

```
Document[0,29]
  childNodes[0]: Doctype[0,28] name="html" publicId[23,24] systemId[27,27]
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[28,29] value="x"
```

## parses: errors

```
warning[27,28]:abrupt-doctype-system-identifier warning[0,28]:unknown-doctype
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html PUBLIC "p" ">x
```

## prints {"mode":"minify"}: code

```
<!doctype html PUBLIC "p" ">x
```
