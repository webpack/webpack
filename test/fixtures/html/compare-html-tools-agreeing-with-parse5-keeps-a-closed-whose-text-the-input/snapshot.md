## tokenizes: tokens

```
comment[0,6|1,5|0,1]< open[6,14|7,13] text[14,19] end=19
```

## parses: tree

```
Document[0,19]
  childNodes[0]: ProcessingInstruction[0,6] name="x" value="y"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[6,19] name="script" name[7,13] content[14,19] startTag[6,14]
        childNodes: Text[14,19] value="<?x y"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[6,14]:expected-doctype-but-got-start-tag warning[19,19]:expected-named-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<?x y><script><?x y</script>
```

## prints {"mode":"copy"}: code

```
<?x y><script><?x y
```
