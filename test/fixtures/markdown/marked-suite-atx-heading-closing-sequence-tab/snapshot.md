## tokenizes: tokens

```
enter:atx-heading[0,8] enter:atx-heading-sequence[0,1] exit:atx-heading-sequence[0,1] enter:atx-heading-text[2,5] enter:chunk-text[2,5] enter:data[2,5] exit:data[2,5] exit:chunk-text[2,5] exit:atx-heading-text[2,5] exit:atx-heading[0,8] enter:atx-heading[8,19] enter:atx-heading-sequence[8,10] exit:atx-heading-sequence[8,10] enter:atx-heading-text[11,14] enter:chunk-text[11,14] enter:data[11,14] exit:data[11,14] exit:chunk-text[11,14] exit:atx-heading-text[11,14] exit:atx-heading[8,19] enter:atx-heading[19,31] enter:atx-heading-sequence[19,22] exit:atx-heading-sequence[19,22] enter:atx-heading-text[23,28] enter:chunk-text[23,28] enter:data[23,28] exit:data[23,28] exit:chunk-text[23,28] exit:atx-heading-text[23,28] exit:atx-heading[19,31] enter:atx-heading[31,43] enter:atx-heading-sequence[31,35] exit:atx-heading-sequence[31,35] enter:atx-heading-text[36,39] enter:chunk-text[36,39] enter:data[36,39] exit:data[36,39] exit:chunk-text[36,39] exit:atx-heading-text[36,39] exit:atx-heading[31,43] enter:atx-heading[43,55] enter:atx-heading-sequence[43,48] exit:atx-heading-sequence[43,48] enter:atx-heading-text[49,54] enter:chunk-text[49,54] enter:data[49,54] exit:data[49,54] exit:chunk-text[49,54] exit:atx-heading-text[49,54] exit:atx-heading[43,55] end=55
```

## parses: tree

```
Root[0,55]
  children[0]: Heading[0,8] value=1
    children: Text[2,5] value="foo"
  children[1]: Heading[8,19] value=2
    children: Text[11,14] value="bar"
  children[2]: Heading[19,31] value=3
    children: Text[23,28] value="baz #"
  children[3]: Heading[31,43] value=4
    children: Text[36,39] value="qux"
  children[4]: Heading[43,55] value=5
    children: Text[49,54] value="quux#"
```

## prints {"mode":"beautify"}: code

```
# foo

## bar

### baz \#

#### qux

##### quux#
```

## prints {"mode":"copy"}: code

```
# foo	#
## bar	###
### baz #	#
#### qux 	#
##### quux#

```
