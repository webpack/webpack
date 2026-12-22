## tokenizes: tokens

```
enter:html-flow[0,16] exit:html-flow[0,16] enter:code-fenced[16,84] enter:code-fenced-fence[16,24] enter:code-fenced-fence-sequence[16,19] exit:code-fenced-fence-sequence[16,19] enter:code-fenced-fence-info[19,23] exit:code-fenced-fence-info[19,23] exit:code-fenced-fence[16,24] enter:code-fenced-value[24,81] exit:code-fenced-value[24,81] enter:code-fenced-fence[81,84] enter:code-fenced-fence-sequence[81,84] exit:code-fenced-fence-sequence[81,84] exit:code-fenced-fence[81,84] exit:code-fenced[16,84] end=84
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
