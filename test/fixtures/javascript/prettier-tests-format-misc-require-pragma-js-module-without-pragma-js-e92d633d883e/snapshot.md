## tokenizes: tokens

```
comment[0,16|2,14|0,2]/* function[18,26] name[32,35] ([35,36] name[36,39] )[39,40] {[43,44] return[48,54] name[55,58] +/-[59,60] num[65,66] +/-[67,68] num[71,72] ;[72,73] }[74,75] end=76
```

## parses: tree

```
Program[0,76] sourceType="module"
  body: FunctionDeclaration[18,75]
    id: Identifier[32,35] name="foo"
    params: Identifier[36,39] name="bar"
    body: BlockStatement[43,75]
      body: ReturnStatement[48,73]
        argument: BinaryExpression[55,72] operator="+"
          left: BinaryExpression[55,66] operator="+"
            left: Identifier[55,58] name="bar"
            right: Literal[65,66] value=3 raw="3"
          right: Literal[71,72] value=4 raw="4"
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
 */

function      foo(bar)


{

  return bar +
    3 +
  4;
}

```
