## tokenizes: tokens

```
comment[0,63|2,61|0,2]/* function[65,73] name[74,77] ([77,78] name[78,81] )[81,82] {[83,84] return[87,93] name[94,97] +/-[98,99] num[100,101] +/-[102,103] num[104,105] ;[105,106] }[107,108] end=109
```

## parses: tree

```
Program[0,109] sourceType="module"
  body: FunctionDeclaration[65,108]
    id: Identifier[74,77] name="foo"
    params: Identifier[78,81] name="bar"
    body: BlockStatement[83,108]
      body: ReturnStatement[87,106]
        argument: BinaryExpression[94,105] operator="+"
          left: BinaryExpression[94,101] operator="+"
            left: Identifier[94,97] name="bar"
            right: Literal[100,101] value=3 raw="3"
          right: Literal[104,105] value=4 raw="4"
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
 * Here lie words above pragmas
 * 
 * @flow
 * @format
 */

function foo(bar) {
  return bar + 3 + 4;
}

```
