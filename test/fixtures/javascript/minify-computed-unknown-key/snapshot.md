## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] return[14,20] [[21,22] name[22,23] ([23,24] )[24,25] ,[25,26] num[26,27] ][27,28] [[28,29] [[29,30] name[30,31] ][31,32] ][32,33] }[33,34] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: FunctionDeclaration[0,34]
    id: Identifier[9,10] name="g"
    params: Identifier[11,12] name="i"
    body: BlockStatement[13,34]
      body: ReturnStatement[14,33]
        argument: MemberExpression[21,33] computed
          object: ArrayExpression[21,28]
            elements[0]: CallExpression[22,25]
              callee: Identifier[22,23] name="f"
            elements[1]: Literal[26,27] value=2 raw="2"
          property: ArrayExpression[29,32]
            elements: Identifier[30,31] name="i"
```

## prints {"mode":"beautify"}: code

```
function g(i) {
  return [f(), 2][[i]];
}
```

## prints {"mode":"minify"}: code

```
function g(i){return[f(),2][[i]]}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function g(i){return[f(),2][[i]]}
```

## prints {"mode":"copy"}: code

```
function g(i){return [f(),2][[i]]}

```
