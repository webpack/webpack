## tokenizes: tokens

```
enter:html-flow[0,78] exit:html-flow[0,78] enter:line-ending-blank[78,79] exit:line-ending-blank[78,79] enter:thematic-break[79,83] exit:thematic-break[79,83] enter:thematic-break[83,87] exit:thematic-break[83,87] enter:thematic-break[87,91] exit:thematic-break[87,91] end=91
```

## parses: tree

```
Root[0,91]
  children[0]: Html[0,78] value="<!-- placeholder for continuous thematic breaks not being treated as yaml -->\n"
  children[1]: ThematicBreak[79,83]
  children[2]: ThematicBreak[83,87]
  children[3]: ThematicBreak[87,91]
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
---
___

```
