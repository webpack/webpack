## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] return[16,22] [[22,23] string[23,25|24,24]="" comment[25,33|27,31|25,27]/* +/-[33,34] typeof[34,40] name[41,42] ][42,43] }[43,44] end=44
```

## parses: tree

```
Program[0,44] sourceType="module"
  body: FunctionDeclaration[0,44]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="b"
    params[1]: Identifier[13,14] name="c"
    body: BlockStatement[15,44]
      body: ReturnStatement[16,43]
        argument: ArrayExpression[22,43]
          elements: BinaryExpression[23,42] operator="+"
            left: Literal[23,25] raw="\"\""
            right: UnaryExpression[34,42] prefix operator="typeof"
              argument: Identifier[41,42] name="b"
```

## prints {"mode":"beautify"}: code

```
function f(b, c) {
  return ["" + typeof b];
}
```

## prints {"mode":"minify"}: code

```
function f(b,c){return[""+typeof b]}
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
function f(b,c){return[""/*! k */+typeof b]}
```

## prints {"mode":"copy"}: code

```
function f(b,c){return[""/*! k */+typeof b]}
```
