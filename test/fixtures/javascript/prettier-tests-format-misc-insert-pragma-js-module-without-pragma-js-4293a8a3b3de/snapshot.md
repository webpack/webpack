## tokenizes: tokens

```
comment[0,52|2,50|0,2]/* function[54,62] name[63,66] ([66,67] name[67,70] )[70,71] {[72,73] return[77,83] name[84,87] +/-[88,89] num[90,91] +/-[92,93] num[94,95] ;[95,96] }[97,98] end=99
```

## parses: tree

```
Program[0,99] sourceType="module"
  body: FunctionDeclaration[54,98]
    id: Identifier[63,66] name="foo"
    params: Identifier[67,70] name="bar"
    body: BlockStatement[72,98]
      body: ReturnStatement[77,96]
        argument: BinaryExpression[84,95] operator="+"
          left: BinaryExpression[84,91] operator="+"
            left: Identifier[84,87] name="bar"
            right: Literal[90,91] value=3 raw="3"
          right: Literal[94,95] value=4 raw="4"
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
 * 
 * Words below the wrong pragma
 */

function foo(bar) { 
  return bar + 3 + 4;
}

```
