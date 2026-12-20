## tokenizes: tokens

```
enter:atx-heading[0,4] enter:atx-heading-sequence[0,2] exit:atx-heading-sequence[0,2] exit:atx-heading[0,4] enter:atx-heading[4,6] enter:atx-heading-sequence[4,5] exit:atx-heading-sequence[4,5] exit:atx-heading[4,6] enter:atx-heading[6,14] enter:atx-heading-sequence[6,9] exit:atx-heading-sequence[6,9] exit:atx-heading[6,14] end=14
```

## parses: tree

```
Root[0,14]
  children[0]: Heading[0,4] value=2
  children[1]: Heading[4,6] value=1
  children[2]: Heading[6,14] value=3
```

## prints {"mode":"beautify"}: code

```
## 

# 

### 
```

## prints {"mode":"copy"}: code

```
## 
#
### ###

```
