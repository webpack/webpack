## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] return[16,22] [[22,23] string[23,25|24,24]="" +/-[25,26] regexp[26,29|27,28]=/x/ ][29,30] }[30,31] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body: FunctionDeclaration[0,31]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="b"
    params[1]: Identifier[13,14] name="c"
    body: BlockStatement[15,31]
      body: ReturnStatement[16,30]
        argument: ArrayExpression[22,30]
          elements: BinaryExpression[23,29] operator="+"
            left: Literal[23,25] raw="\"\""
            right: Literal[26,29] raw="/x/"
```

## prints {"mode":"beautify"}: code

```
function f(b, c) {
  return ["" + /x/];
}
```

## prints {"mode":"minify"}: code

```
function f(b,c){return[""+/x/]}
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
function f(b,c){return["/x/"]}
```

## prints {"mode":"copy"}: code

```
function f(b,c){return[""+/x/]}
```
