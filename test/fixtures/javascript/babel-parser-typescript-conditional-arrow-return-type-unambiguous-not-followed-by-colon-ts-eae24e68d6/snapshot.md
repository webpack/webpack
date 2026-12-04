## tokenizes: tokens

```
comment[0,75|2,75|0,2]// comment[76,128|78,128|76,78]// name[129,130] ?[131,132] ([133,134] name[134,135] :[135,136] name[137,138] )[138,139] :[139,140] name[141,142] =>[143,145] name[146,147] ;[147,148] end=149
```

## parses: tree

```
undefined
```

## parses: errors

```
error[135,136]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (3:6)
```
