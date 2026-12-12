## tokenizes: tokens

```
comment[0,29|2,27|0,2]/* function[31,39] name[45,48] ([48,49] name[49,52] )[52,53] {[56,57] return[61,67] name[68,71] +/-[72,73] num[78,79] +/-[80,81] num[84,85] ;[85,86] }[87,88] end=89
```

## parses: tree

```
Program[0,89] sourceType="module"
  body: FunctionDeclaration[31,88]
    id: Identifier[45,48] name="foo"
    params: Identifier[49,52] name="bar"
    body: BlockStatement[56,88]
      body: ReturnStatement[61,86]
        argument: BinaryExpression[68,85] operator="+"
          left: BinaryExpression[68,79] operator="+"
            left: Identifier[68,71] name="bar"
            right: Literal[78,79] value=3 raw="3"
          right: Literal[84,85] value=4 raw="4"
```

## prints {"mode":"beautify"}: code

```
function foo(bar) {
  return bar + 3 + 4;
}
```

## prints {"mode":"minify"}: code

```
function foo(bar){return bar+3+4}
```

## prints {"mode":"copy"}: code

```
/**
 * @flow
 * @noformat
 */

function      foo(bar)


{

  return bar +
    3 +
  4;
}

```
