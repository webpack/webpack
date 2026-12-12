## tokenizes: tokens

```
comment[0,31|2,29|0,2]/* function[33,41] name[47,50] ([50,51] name[51,54] )[54,55] {[58,59] return[63,69] name[70,73] +/-[74,75] num[80,81] +/-[82,83] num[86,87] ;[87,88] }[89,90] end=91
```

## parses: tree

```
Program[0,91] sourceType="module"
  body: FunctionDeclaration[33,90]
    id: Identifier[47,50] name="foo"
    params: Identifier[51,54] name="bar"
    body: BlockStatement[58,90]
      body: ReturnStatement[63,88]
        argument: BinaryExpression[70,87] operator="+"
          left: BinaryExpression[70,81] operator="+"
            left: Identifier[70,73] name="bar"
            right: Literal[80,81] value=3 raw="3"
          right: Literal[86,87] value=4 raw="4"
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
 * @noprettier
 */

function      foo(bar)


{

  return bar +
    3 +
  4;
}

```
