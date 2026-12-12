## tokenizes: tokens

```
enter:block-quote[0,210] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,13] enter:strong[2,13] enter:attention-sequence[2,4] exit:attention-sequence[2,4] enter:chunk-text[4,11] enter:data[4,11] exit:data[4,11] exit:chunk-text[4,11] enter:attention-sequence[11,13] exit:attention-sequence[11,13] exit:strong[2,13] exit:chunk-text[2,13] enter:block-quote-prefix[14,16] exit:block-quote-prefix[14,16] enter:chunk-text[16,209] enter:link[16,209] enter:label-link[16,72] enter:label-marker[16,17] exit:label-marker[16,17] enter:label-text[17,71] enter:chunk-text[17,71] enter:data[17,71] exit:data[17,71] exit:chunk-text[17,71] exit:label-text[17,71] enter:label-marker[71,72] exit:label-marker[71,72] exit:label-link[16,72] enter:resource[72,209] enter:resource-destination[73,208] exit:resource-destination[73,208] exit:resource[72,209] exit:link[16,209] exit:chunk-text[16,209] exit:block-quote[0,210] end=210
```

## parses: tree

```
Root[0,210]
  children: Blockquote[0,210]
    children: Paragraph[2,210]
      children[0]: Strong[2,13]
        children: Text[4,11] value="Source:"
      children[1]: Text[13,14] value="\n"
      children[2]: Link[16,209] url[73,208]
        children: Text[17,71] value="packages/react-dom/src/client/ReactDOMComponent.js:225"
```

## prints {"mode":"beautify"}: code

```
> **Source:**
> [packages/react-dom/src/client/ReactDOMComponent.js:225](https://github.com/facebook/react/blob/8a8d973d3cc5623676a84f87af66ef9259c3937c/packages/react-dom/src/client/ReactDOMComponent.js#L225)
```

## prints {"mode":"copy"}: code

```
> **Source:**
> [packages/react-dom/src/client/ReactDOMComponent.js:225](https://github.com/facebook/react/blob/8a8d973d3cc5623676a84f87af66ef9259c3937c/packages/react-dom/src/client/ReactDOMComponent.js#L225)

```
