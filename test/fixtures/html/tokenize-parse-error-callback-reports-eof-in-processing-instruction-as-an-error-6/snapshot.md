## tokenizes: tokens

```
comment[0,4|1,3|0,1]< warning[7,8]:invalid-first-character-of-tag-name text[4,5] comment[5,8|7,8|5,7]</ end=8
```

## parses: tree

```
Document[0,8]
  childNodes[0]: ProcessingInstruction[0,4] name="a"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[4,5] value="x"
      childNodes[1]: Comment[5,8] value="1"
```

## parses: errors

```
warning[7,8]:invalid-first-character-of-tag-name warning[4,5]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
<?a>x</1>
```

## prints {"mode":"minify"}: code

```
<?a>x
```

## prints {"mode":"copy"}: code

```
<?a>x</1
```
