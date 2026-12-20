## tokenizes: tokens

```
hash[0,3|1,3]# end=3
```

## parses: tree

```
Stylesheet[0,3]
```

## parses: errors

```
error[3,3]:eof-in-qualified-rule
```

## parses {"entry":"parseAComponentValue"}: tree

```
Hash[0,3] value="id" id name[1,3]
```

## prints {"mode":"copy"}: code

```
#id
```
