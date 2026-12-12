## tokenizes: tokens

```
error[9,9]:eof-in-comment comment[0,9|4,9|0,4]<!-- end=9
```

## parses: tree

```
Document[0,9]
  childNodes[0]: Comment[0,9] value="--! >"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
error[9,9]:eof-in-comment warning[9,9]:expected-doctype-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<!----! >-->
```

## prints {"mode":"copy"}: code

```
<!----! >
```
