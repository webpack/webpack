## tokenizes: tokens

```
enter:paragraph[0,142] enter:chunk-text[0,141] enter:data[0,141] exit:data[0,141] exit:chunk-text[0,141] exit:paragraph[0,142] end=142
```

## parses: tree

```
Root[0,142]
  children: Paragraph[0,142]
    children: Text[0,141] value="{% callout type=\"info\" %}\nFor the sake of example, the router's public address is 5.6.7.8 and its private address is 10.0.0.1.\n{% /callout %}"
```

## prints {"mode":"beautify"}: code

```
{% callout type="info" %}
For the sake of example, the router's public address is 5.6.7.8 and its private address is 10.0.0.1.
{% /callout %}
```
