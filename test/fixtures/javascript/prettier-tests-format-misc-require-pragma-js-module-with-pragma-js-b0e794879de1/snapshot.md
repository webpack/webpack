## tokenizes: tokens

```
comment[0,27|2,25|0,2]/* function[29,37] name[43,46] ([46,47] name[47,50] )[50,51] {[54,55] return[59,65] name[66,69] +/-[70,71] num[76,77] +/-[78,79] num[82,83] ;[83,84] }[85,86] end=87
```

## parses: tree

```
Program[0,87] sourceType="module"
  body: FunctionDeclaration[29,86]
    id: Identifier[43,46] name="foo"
    params: Identifier[47,50] name="bar"
    body: BlockStatement[54,86]
      body: ReturnStatement[59,84]
        argument: BinaryExpression[66,83] operator="+"
          left: BinaryExpression[66,77] operator="+"
            left: Identifier[66,69] name="bar"
            right: Literal[76,77] value=3 raw="3"
          right: Literal[82,83] value=4 raw="4"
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
 * @format
 */

function      foo(bar)


{

  return bar +
    3 +
  4;
}

```
