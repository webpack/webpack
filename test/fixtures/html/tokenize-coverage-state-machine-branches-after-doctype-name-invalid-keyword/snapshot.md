## tokenizes: tokens

```
warning[15,16]:invalid-character-sequence-after-doctype-name doctype[0,19|10,14|-1,-1|-1,-1]! end=19
```

## parses: tree

```
Document[0,19]
  childNodes[0]: Doctype[0,19] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[15,16]:invalid-character-sequence-after-doctype-name
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html FOO>
```

## prints {"mode":"minify"}: code

```
<!doctype html FOO>
```
