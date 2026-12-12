## tokenizes: tokens

```
name[0,3] :[3,4] num[5,7] ;[7,8] name[9,12] :[12,13] num[14,16] ;[16,17] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body[0]: LabeledStatement[0,8]
    label: Identifier[0,3] name="foo"
    body: ExpressionStatement[5,8]
      expression: Literal[5,7] value=10 raw="10"
  body[1]: LabeledStatement[9,17]
    label: Identifier[9,12] name="foo"
    body: ExpressionStatement[14,17]
      expression: Literal[14,16] value=20 raw="20"
```

## prints {"mode":"beautify"}: code

```
foo: 10;
foo: 20;
```

## prints {"mode":"minify"}: code

```
foo:10;foo:20;
```

## prints {"mode":"copy"}: code

```
foo: 10; foo: 20;
```
