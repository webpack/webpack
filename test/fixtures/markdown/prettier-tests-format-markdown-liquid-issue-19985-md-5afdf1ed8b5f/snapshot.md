## tokenizes: tokens

```
enter:paragraph[0,142] enter:chunk-text[0,141] enter:data[0,141] exit:data[0,141] exit:chunk-text[0,141] exit:paragraph[0,142] end=142
```

## parses: tree

```
Root[0,142]
  children: Paragraph[0,142]
    children[0]: Text[0,25] value="{% callout type=\"info\" %}"
    children[1]: Text[25,26] value="\n"
    children[2]: Text[26,126] value="For the sake of example, the router's public address is 5.6.7.8 and its private address is 10.0.0.1."
    children[3]: Text[126,127] value="\n"
    children[4]: Text[127,141] value="{% /callout %}"
```

## prints {"mode":"beautify"}: code

```
{% callout type="info" %}
For the sake of example, the router's public address is 5.6.7.8 and its private address is 10.0.0.1.
{% /callout %}
```

## prints {"mode":"copy"}: code

```
{% callout type="info" %}
For the sake of example, the router's public address is 5.6.7.8 and its private address is 10.0.0.1.
{% /callout %}

```
