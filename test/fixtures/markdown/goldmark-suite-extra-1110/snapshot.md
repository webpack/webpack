## tokenizes: tokens

```
enter:paragraph[0,71] enter:chunk-text[0,70] enter:link[0,70] enter:label-link[0,3] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-text[1,2] enter:chunk-text[1,2] enter:data[1,2] exit:data[1,2] exit:chunk-text[1,2] exit:label-text[1,2] enter:label-marker[2,3] exit:label-marker[2,3] exit:label-link[0,3] enter:resource[3,70] enter:resource-destination[4,69] exit:resource-destination[4,69] exit:resource[3,70] exit:link[0,70] exit:chunk-text[0,70] exit:paragraph[0,71] enter:line-ending-blank[71,72] exit:line-ending-blank[71,72] enter:paragraph[72,145] enter:chunk-text[72,144] enter:data[72,144] exit:data[72,144] exit:chunk-text[72,144] exit:paragraph[72,145] end=145
```

## parses: tree

```
Root[0,145]
  children[0]: Paragraph[0,71]
    children: Link[0,70] url[4,69]
      children: Text[1,2] value="a"
  children[1]: Paragraph[72,145]
    children: Text[72,144] value="[b]((((((((((((((((((((((((((((((((((x))))))))))))))))))))))))))))))))))"
```

## prints {"mode":"beautify"}: code

```
[a](<((((((((((((((((((((((((((((((((x))))))))))))))))))))))))))))))))>)

[b]((((((((((((((((((((((((((((((((((x))))))))))))))))))))))))))))))))))
```

## prints {"mode":"copy"}: code

```
[a](((((((((((((((((((((((((((((((((x)))))))))))))))))))))))))))))))))

[b]((((((((((((((((((((((((((((((((((x))))))))))))))))))))))))))))))))))

```
