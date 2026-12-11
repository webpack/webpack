## tokenizes: tokens

```
text[0,1] comment[1,9|5,6|1,5]<!-- comment[9,24|18,21|9,18]<![CDATA[ comment[24,36|26,35|24,26]<! end=36
```

## parses: tree

```
Document[0,36]
  childNodes[0]: Comment[1,9] value="c"
  childNodes[1]: Comment[9,24] value="<d>"
  childNodes[2]: Comment[24,36] value="ELEMENT e"
```

## prints {"mode":"beautify"}: code

```
<!--c--><![CDATA[<d>]]><!ELEMENT e>
```

## prints {"mode":"copy"}: code

```
a<!--c--><![CDATA[<d>]]><!ELEMENT e>
```
