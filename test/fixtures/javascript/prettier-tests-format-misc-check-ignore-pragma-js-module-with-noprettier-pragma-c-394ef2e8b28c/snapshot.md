## tokenizes: tokens

```
comment[0,55|2,53|0,2]/* function[57,65] name[71,74] ([74,75] name[75,78] )[78,79] {[82,83] return[87,93] name[94,97] +/-[98,99] num[104,105] +/-[106,107] num[110,111] ;[111,112] }[113,114] end=115
```

## parses: tree

```
Program[0,115] sourceType="module"
  body: FunctionDeclaration[57,114]
    id: Identifier[71,74] name="foo"
    params: Identifier[75,78] name="bar"
    body: BlockStatement[82,114]
      body: ReturnStatement[87,112]
        argument: BinaryExpression[94,111] operator="+"
          left: BinaryExpression[94,105] operator="+"
            left: Identifier[94,97] name="bar"
            right: Literal[104,105] value=3 raw="3"
          right: Literal[110,111] value=4 raw="4"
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
 * @noprettier -- reason to not format
 */

function      foo(bar)


{

  return bar +
    3 +
  4;
}

```
