## tokenizes: tokens

```
name[0,9] :[9,10] name[11,15] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body: LabeledStatement[0,15]
    label: Identifier[0,9] name="__proto__"
    body: ExpressionStatement[11,15]
      expression: Identifier[11,15] name="test"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
__proto__:test;
```
