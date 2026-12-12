## tokenizes: tokens

```
warning[2,5]:disallowed-processing-instruction-target comment[0,9|1,8|0,1]< warning[11,25]:disallowed-processing-instruction-target comment[9,26|10,25|9,10]< end=26
```

## parses: tree

```
Document[0,26]
  childNodes[0]: Comment[0,9] value="?XML a?"
  childNodes[1]: Comment[9,26] value="?xml-stylesheet"
  childNodes[2]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[2,5]:disallowed-processing-instruction-target warning[11,25]:disallowed-processing-instruction-target warning[26,26]:expected-doctype-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<?XML a?><?xml-stylesheet>
```
