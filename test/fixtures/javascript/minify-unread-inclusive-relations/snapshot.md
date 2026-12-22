## tokenizes: tokens

```
name[0,3] </>/<=/>=[4,6] name[7,10] ;[10,11] name[12,15] </>/<=/>=[16,18] name[19,22] ;[22,23] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body[0]: ExpressionStatement[0,11]
    expression: BinaryExpression[0,10] operator="<="
      left: Identifier[0,3] name="foo"
      right: Identifier[7,10] name="bar"
  body[1]: ExpressionStatement[12,23]
    expression: BinaryExpression[12,22] operator=">="
      left: Identifier[12,15] name="foo"
      right: Identifier[19,22] name="bar"
```

## prints {"mode":"beautify"}: code

```
foo <= bar;
foo >= bar;
```

## prints {"mode":"minify"}: code

```
foo<=bar;foo>=bar;
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":true,"module":false,"ecma":2020}: code

```
foo<bar,foo<bar;
```

## prints {"mode":"minify","compress":{"comparisons":false},"mangle":false,"module":false}: code

```
foo<=bar,foo>=bar;
```

## prints {"mode":"minify","compress":{"side_effects":false},"mangle":false,"module":false}: code

```
foo<=bar,foo>=bar;
```

## prints {"mode":"minify","compress":{"expression":true},"mangle":false,"module":false}: code

```
foo<=bar,foo>=bar;
```

## prints {"mode":"minify","compress":false,"mangle":false,"module":false}: code

```
foo<=bar;foo>=bar;
```

## prints {"mode":"copy"}: code

```
foo <= bar;
foo >= bar;

```

## prints {"mode":"minify","compress":false,"mangle":false}: code

```
foo<=bar;foo>=bar;
```

## prints {"mode":"minify","compress":{"comparisons":false},"mangle":false}: code

```
foo<=bar,foo>=bar;
```

## prints {"mode":"minify","compress":{"side_effects":false},"mangle":false}: code

```
foo<=bar,foo>=bar;
```

## prints {"mode":"minify","compress":{"expression":true},"mangle":false}: code

```
foo<=bar,foo>=bar;
```

## prints {"mode":"minify","compress":{"defaults":false,"side_effects":true},"mangle":false}: code

```
foo<=bar;foo>=bar;
```
