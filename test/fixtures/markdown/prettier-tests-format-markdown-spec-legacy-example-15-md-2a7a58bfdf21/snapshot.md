## tokenizes: tokens

```
enter:html-flow[0,78] exit:html-flow[0,78] enter:line-ending-blank[78,79] exit:line-ending-blank[78,79] enter:thematic-break[79,84] exit:thematic-break[79,84] enter:thematic-break[84,90] exit:thematic-break[84,90] enter:thematic-break[90,97] exit:thematic-break[90,97] end=97
```

## parses: tree

```
Root[0,97]
  children[0]: Html[0,78] value="<!-- placeholder for continuous thematic breaks not being treated as yaml -->\n"
  children[1]: ThematicBreak[79,84]
  children[2]: ThematicBreak[84,90]
  children[3]: ThematicBreak[90,97]
```

## prints {"mode":"beautify"}: code

```
<!-- placeholder for continuous thematic breaks not being treated as yaml -->

***

***

***

```

## prints {"mode":"copy"}: code

```
<!-- placeholder for continuous thematic breaks not being treated as yaml -->

 ***
  ***
   ***

```
