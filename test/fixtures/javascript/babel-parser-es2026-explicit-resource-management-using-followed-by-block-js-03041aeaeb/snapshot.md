## tokenizes: tokens

```
name[0,5] {[6,7] name[8,11] }[12,13] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body[0]: ExpressionStatement[0,5]
    expression: Identifier[0,5] name="using"
  body[1]: BlockStatement[6,13]
    body: ExpressionStatement[8,11]
      expression: Identifier[8,11] name="foo"
```

## prints {"mode":"beautify"}: code

```
using;
{
  foo;
}
```

## prints {"mode":"minify"}: code

```
using;{foo}
```

## prints {"mode":"copy"}: code

```
using
{ foo }
```
