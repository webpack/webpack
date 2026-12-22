## tokenizes: tokens

```
enter:atx-heading[0,7] enter:atx-heading-sequence[0,1] exit:atx-heading-sequence[0,1] enter:atx-heading-text[2,6] enter:chunk-text[2,6] enter:data[2,6] exit:data[2,6] exit:chunk-text[2,6] exit:atx-heading-text[2,6] exit:atx-heading[0,7] end=7
```

## parses: tree

```
Root[0,7]
  children: Heading[0,7] value=1
    children: Text[2,6] value="body"
```

## prints {"mode":"beautify"}: code

```
# body
```

## prints {"mode":"beautify","visit":{"types":["Heading"],"exit":false,"at":[{"type":"Heading","do":"setValue","args":[7]},{"type":"Heading","do":"setName","args":["bad"]},{"type":"Heading","do":"insert","args":[999,"bad"]},{"type":"Heading","do":"insert","args":[{"Field":"children"},{"node":"parent"}]},{"type":"Heading","do":"setValue","args":[2]}]}}: code

```
## body
```

## prints {"mode":"beautify","visit":{"types":["Heading"],"exit":false,"at":[{"type":"Heading","do":"setValue","args":[7]},{"type":"Heading","do":"setName","args":["bad"]},{"type":"Heading","do":"insert","args":[999,"bad"]},{"type":"Heading","do":"insert","args":[{"Field":"children"},{"node":"parent"}]},{"type":"Heading","do":"setValue","args":[2]}]}}: visits

```
Heading[0,7] !setValue: markdown syntax: invalid heading depth or list start !setName: markdown syntax: invalid text part !insert: markdown syntax: this node has no children field !insert: markdown syntax: a Root cannot be put inside itself !setValue
```

## prints {"mode":"beautify","visit":{"types":["Heading"],"exit":false,"at":[{"type":"Heading","do":"setFlag","args":[{"Flag":"setext"},true]},{"type":"Heading","do":"setValue","args":[3]},{"type":"Heading","do":"setFlag","args":[{"Flag":"setext"},true]}]}}: code

```
### body
```

## prints {"mode":"beautify","visit":{"types":["Heading"],"exit":false,"at":[{"type":"Heading","do":"setFlag","args":[{"Flag":"setext"},true]},{"type":"Heading","do":"setValue","args":[3]},{"type":"Heading","do":"setFlag","args":[{"Flag":"setext"},true]}]}}: visits

```
Heading[0,7] !setFlag !setValue !setFlag: markdown syntax: this flag follows from syntax; replace the node instead
```

## prints {"mode":"copy"}: code

```
# body

```
