## tokenizes: tokens

```
enter:html-flow[0,78] exit:html-flow[0,78] enter:line-ending-blank[78,79] exit:line-ending-blank[78,79] enter:thematic-break[79,84] exit:thematic-break[79,84] enter:atx-heading[84,91] enter:atx-heading-sequence[84,86] exit:atx-heading-sequence[84,86] enter:atx-heading-text[87,90] enter:chunk-text[87,90] enter:data[87,90] exit:data[87,90] exit:chunk-text[87,90] exit:atx-heading-text[87,90] exit:atx-heading[84,91] enter:thematic-break[91,96] exit:thematic-break[91,96] end=96
```

## parses: tree

```
Root[0,96]
  children[0]: Html[0,78] value="<!-- placeholder for continuous thematic breaks not being treated as yaml -->\n"
  children[1]: ThematicBreak[79,84]
  children[2]: Heading[84,91] value=2
    children: Text[87,90] value="foo"
  children[3]: ThematicBreak[91,96]
```

## prints {"mode":"beautify"}: code

```
<!-- placeholder for continuous thematic breaks not being treated as yaml -->

***

## foo

***

```

## prints {"mode":"copy"}: code

```
<!-- placeholder for continuous thematic breaks not being treated as yaml -->

****
## foo
****

```
