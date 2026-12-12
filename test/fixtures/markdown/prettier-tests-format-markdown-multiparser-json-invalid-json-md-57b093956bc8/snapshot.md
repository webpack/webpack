## tokenizes: tokens

```
enter:html-flow[0,84] exit:html-flow[0,84] end=84
```

## parses: tree

```
Root[0,84]
  children[0]: Html[0,16] value="<!-- #10333 -->\n"
  children[1]: Code[16,84] name="json" value="packages\\the-hub\\cypress\\fixtures\\gridConfiguration.json\n" lang[19,23]
```

## prints {"mode":"beautify"}: code

````
<!-- #10333 -->

```json
packages\the-hub\cypress\fixtures\gridConfiguration.json
```
````

## prints {"mode":"copy"}: code

````
<!-- #10333 -->
```json
packages\the-hub\cypress\fixtures\gridConfiguration.json
```
````
