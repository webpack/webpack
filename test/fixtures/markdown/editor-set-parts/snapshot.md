## tokenizes: tokens

```
enter:atx-heading[0,6] enter:atx-heading-sequence[0,1] exit:atx-heading-sequence[0,1] enter:atx-heading-text[2,5] enter:chunk-text[2,5] enter:data[2,5] exit:data[2,5] exit:chunk-text[2,5] exit:atx-heading-text[2,5] exit:atx-heading[0,6] enter:line-ending-blank[6,7] exit:line-ending-blank[6,7] enter:code-fenced[7,19] enter:code-fenced-fence[7,11] enter:code-fenced-fence-sequence[7,10] exit:code-fenced-fence-sequence[7,10] exit:code-fenced-fence[7,11] enter:code-fenced-value[11,15] exit:code-fenced-value[11,15] enter:code-fenced-fence[15,19] enter:code-fenced-fence-sequence[15,18] exit:code-fenced-fence-sequence[15,18] exit:code-fenced-fence[15,19] exit:code-fenced[7,19] enter:line-ending-blank[19,20] exit:line-ending-blank[19,20] enter:paragraph[20,29] enter:chunk-text[20,28] enter:link[20,28] enter:label-link[20,23] enter:label-marker[20,21] exit:label-marker[20,21] enter:label-text[21,22] enter:chunk-text[21,22] enter:data[21,22] exit:data[21,22] exit:chunk-text[21,22] exit:label-text[21,22] enter:label-marker[22,23] exit:label-marker[22,23] exit:label-link[20,23] enter:resource[23,28] enter:resource-destination[24,27] exit:resource-destination[24,27] exit:resource[23,28] exit:link[20,28] exit:chunk-text[20,28] exit:paragraph[20,29] end=29
```

## parses: tree

```
Root[0,29]
  children[0]: Heading[0,6] value=1
    children: Text[2,5] value="old"
  children[1]: Code[7,19] value="old\n"
  children[2]: Paragraph[20,29]
    children: Link[20,28] url[24,27]
      children: Text[21,22] value="x"
```

## prints {"mode":"beautify"}: code

````
# old

```
old
```

[x](url)
````

## prints {"mode":"beautify","visit":{"types":["Heading","Code","Link"],"exit":false,"at":[{"type":"Heading","do":"setValue","args":[3]},{"type":"Code","do":"setName","args":["js"]},{"type":"Code","do":"setText","args":[{"Part":"meta"},"title"]},{"type":"Code","do":"setValue","args":["body\n"]},{"type":"Link","do":"setText","args":[{"Part":"url"},"a b&c"]},{"type":"Link","do":"setText","args":[{"Part":"title"},"a\"b"]}]}}: code

````
### old

```js title
body
```

[x](<a b&amp;c> 'a"b')
````

## prints {"mode":"beautify","visit":{"types":["Heading","Code","Link"],"exit":false,"at":[{"type":"Heading","do":"setValue","args":[3]},{"type":"Code","do":"setName","args":["js"]},{"type":"Code","do":"setText","args":[{"Part":"meta"},"title"]},{"type":"Code","do":"setValue","args":["body\n"]},{"type":"Link","do":"setText","args":[{"Part":"url"},"a b&c"]},{"type":"Link","do":"setText","args":[{"Part":"title"},"a\"b"]}]}}: visits

```
Heading[0,6] !setValue
Code[7,19] !setName !setText !setValue
Link[20,28] !setText !setText
```

## prints {"mode":"beautify","visit":{"types":["Code"],"exit":false,"at":[{"type":"Code","do":"setName","args":["a&copy;"]},{"type":"Code","do":"setText","args":[{"Part":"meta"},"b&copy;"]}]}}: code

````
# old

```a&amp;copy; b&amp;copy;
old
```

[x](url)
````

## prints {"mode":"beautify","visit":{"types":["Code"],"exit":false,"at":[{"type":"Code","do":"setName","args":["a&copy;"]},{"type":"Code","do":"setText","args":[{"Part":"meta"},"b&copy;"]}]}}: visits

```
Code[7,19] !setName !setText
```

## prints {"mode":"copy"}: code

````
# old

```
old
```

[x](url)

````
