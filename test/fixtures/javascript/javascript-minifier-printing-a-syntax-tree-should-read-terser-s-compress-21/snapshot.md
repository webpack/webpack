## tokenizes: tokens

```
var[0,3] name[4,7] =[7,8] num[8,9] ,[9,10] name[10,13] =[13,14] num[14,15] ;[15,16] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body: VariableDeclaration[0,16] kind="var"
    declarations[0]: VariableDeclarator[4,9]
      id: Identifier[4,7] name="foo"
      init: Literal[8,9] value=1 raw="1"
    declarations[1]: VariableDeclarator[10,15]
      id: Identifier[10,13] name="bar"
      init: Literal[14,15] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
var foo = 1, bar = 2;
```

## prints {"mode":"minify"}: code

```
var foo=1,bar=2;
```

## prints {"mode":"minify","compress":{"toplevel":true,"top_retain":["bar"]},"mangle":false}: code

```
var bar=2;
```

## prints {"mode":"minify","compress":{"top_retain":"foo"},"mangle":false}: code

```
var foo=1;
```

## prints {"mode":"minify","compress":{"toplevel":true,"top_retain":"foo, bar"},"mangle":false}: code

```
var foo=1,bar=2;
```

## prints {"mode":"minify","compress":{"top_retain":"foo","toplevel":false},"mangle":false}: code

```
var foo=1,bar=2;
```

## prints {"mode":"copy"}: code

```
var foo=1,bar=2;
```

## prints {"mode":"minify","compress":{"toplevel":true,"top_retain":{"regexp":"^f","flags":"g"}},"mangle":false}: code

```
var foo=1;
```
