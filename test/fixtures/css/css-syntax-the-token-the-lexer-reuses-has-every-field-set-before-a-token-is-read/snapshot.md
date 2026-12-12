## tokenizes: tokens

```
url[0,10|4,9] whitespace[10,11] dimension[11,14|11,12|12,14]integer whitespace[14,15] hash[15,19|16,19]# end=19
```

## parses: tree

```
Stylesheet[0,19]
```

## parses: errors

```
error[19,19]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
url(a.png) 1px #ff0
```
