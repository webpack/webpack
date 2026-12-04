## tokenizes: tokens

```
comment[0,45|2,45|0,2]// name[47,51] name[52,56] {[57,58] }[58,59] export[61,67] {[68,69] name[70,74] name[75,77] default[78,85] }[86,87] end=88
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[47,51]:unexpected-reserved-word error[52,56]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'enum' is reserved (3:0)
```
