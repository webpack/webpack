## tokenizes: tokens

```
comment[0,76|2,76|0,2]// comment[77,121|79,121|77,79]// name[122,131] name[132,133] extends[134,141] this[142,146] .[146,147] name[147,148] {[149,150] }[150,151] name[152,156] name[157,158] =[159,160] typeof[161,167] var[168,171] .[171,172] name[172,175] ;[175,176] end=177
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[122,131]:unexpected-reserved-word error[132,133]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'interface' is reserved (3:0)
```
